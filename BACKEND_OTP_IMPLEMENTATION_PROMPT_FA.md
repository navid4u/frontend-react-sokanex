# پرامپت اجرایی تغییرات بک‌اند سوکانکس

این پروژه Django/DRF بک‌اند سوکانکس است. بدون حذف، تغییر نام یا شکستن endpointهای موجود، قابلیت‌های زیر را production-ready پیاده‌سازی کن. ابتدا ساختار فعلی پروژه، مدل User سفارشی، renderer پاسخ‌ها، SimpleJWT، ثبت device/activity، permissionها، throttling و تست‌های موجود را کامل بررسی کن و تغییرات را با معماری فعلی هماهنگ ساز.

## ۱. استاندارد شماره همراه ایران

- یک تابع مرکزی برای تبدیل ارقام فارسی/عربی به انگلیسی و نرمال‌سازی شماره بساز.
- ورودی‌های `09121234567`، `۹۱۲...` با صفر، `9121234567`، `+989121234567`، `00989121234567` و `989121234567` باید به `09121234567` تبدیل شوند.
- پس از نرمال‌سازی فقط الگوی `^09\d{9}$` معتبر باشد.
- شماره موبایل در دیتابیس unique و canonical ذخیره شود.
- migration داده‌ای امن برای نرمال‌سازی شماره‌های قبلی ایجاد کن؛ در برخورد با duplicate عملیات migration متوقف و گزارش واضح بده، داده را خودسرانه حذف نکن.

## ۲. ثبت‌نام ساده موبایل‌محور

Endpoint قبلی حفظ شود:

`POST /api/accounts/register/`

Payload جدید:

```json
{
  "first_name": "علی",
  "last_name": "احمدی",
  "phone": "09121234567",
  "username": "09121234567",
  "password": "StrongPass123!",
  "password_confirm": "StrongPass123!"
}
```

- `first_name`، `last_name`، `phone` و password امن الزامی باشند.
- username در سمت سرور همیشه برابر phone نرمال‌شده قرار گیرد؛ به مقدار ناسازگار ارسالی اعتماد نکن.
- `password_confirm` را بررسی و هرگز ذخیره نکن. برای سازگاری، اگر کلاینت قدیمی این فیلد را نفرستاد ثبت‌نام همچنان با قواعد فعلی کار کند.
- ایمیل اختیاری باشد.
- رمز با validatorهای استاندارد Django بررسی و با `set_password` هش شود.
- Profile جزئیات، device/activity و سایر side effectهای فعلی حفظ شوند.
- duplicate phone/username با HTTP 400 و خطای فیلدی فارسی و قابل نمایش برگردد.
- ثبت‌نام موفق HTTP 201 بدهد و password را برنگرداند.

## ۳. OTP چهاررقمی امن

دو endpoint عمومی جدید بساز:

`POST /api/accounts/auth/otp/request/`

Payload:

```json
{"phone":"09121234567"}
```

پاسخ موفق:

```json
{"success":true,"message":"کد تأیید ارسال شد.","data":{"expires_in":120,"resend_after":120}}
```

و:

`POST /api/accounts/auth/otp/verify/`

Payload:

```json
{"phone":"09121234567","code":"4839"}
```

پاسخ موفق باید JWT فعلی پروژه را با همین قرارداد برگرداند:

```json
{"success":true,"message":"ورود موفق بود.","data":{"access":"...","refresh":"..."}}
```

قواعد امنیتی:

- کد با `secrets.randbelow` و دقیقاً چهاررقمی تولید شود.
- OTP خام در دیتابیس یا log ذخیره نشود؛ فقط hash/HMAC امن ذخیره شود.
- اعتبار کد ۲ دقیقه، یک‌بارمصرف و پس از verify موفق فوراً باطل شود.
- برای هر phone و IP حداکثر ۳ درخواست در ۱۰ دقیقه و cooldown ارسال مجدد ۱۲۰ ثانیه اعمال شود.
- حداکثر ۵ تلاش verify؛ بعد از آن OTP قفل و باطل شود.
- پاسخ request برای شماره موجود و ناموجود از نظر متن و زمان تا حد ممکن یکسان باشد تا user enumeration رخ ندهد. با توجه به اینکه OTP برای ورود است، برای شماره ناموجود JWT صادر نشود.
- تمام خطاها JSON استاندارد پروژه باشند؛ هیچ HTML، traceback، APIKey یا جزئیات provider به کلاینت نرسد.
- هنگام verify موفق، ثبت login activity و connected device دقیقاً مانند ورود با password انجام شود.
- logout/blacklist و محدودیت دستگاه‌های فعال موجود حفظ شود.

## ۴. اتصال Payamito/Payamak Panel فقط در سرور

از سرویس زیر استفاده کن:

`POST https://rest.payamak-panel.com/api/SendSMS/SendOTP`

Payload provider شامل `username`، `password`، `to`، `from` و `code` است. اطلاعات محرمانه فقط از environment خوانده شوند:

```text
PAYAMITO_USERNAME=
PAYAMITO_API_KEY=
PAYAMITO_FROM_NUMBER=
PAYAMITO_TIMEOUT_SECONDS=15
```

- هیچ credential در source code، migration، تست، response یا log قرار نگیرد.
- درخواست با HTTPS، JSON و timeout مشخص اجرا شود.
- موفقیت فقط زمانی است که HTTP مناسب و `RetStatus == 1` باشد؛ چون provider ممکن است خطای کاربردی را با HTTP 200 برگرداند.
- `Value` و `StrRetStatus` را امن پردازش کن، اما اطلاعات حساس را log نکن.
- retry خودکار ارسال OTP انجام نده تا پیام تکراری ارسال نشود؛ فقط خطای کنترل‌شده برگردان.
- یک service class مستقل و قابل mock برای provider بساز.
- در production اگر envها ناقص‌اند، system check واضح ایجاد کن؛ برنامه نباید با secret پیش‌فرض اجرا شود.

## ۵. ورود با رمز عبور

- endpoint فعلی `POST /api/token/` حفظ شود.
- کاربر بتواند شماره همراه نرمال‌شده را به‌عنوان username وارد کند.
- کاربران قدیمی با username قبلی همچنان بتوانند وارد شوند؛ تغییر backward-incompatible نده.
- پاسخ موفق token هم قرارداد قدیمی مستقیم و هم renderer استاندارد پروژه را نشکند؛ ساختار نهایی مورد انتظار فرانت `data.access/data.refresh` یا مستقیم `access/refresh` است.
- خطای credential با HTTP 401 و JSON برگردد، نه HTML.

## ۶. پشتیبانی

- یک حساب سیستمی فعال با username دقیق `support` از طریق data migration یا management command idempotent فراهم کن؛ password تصادفی/غیرقابل ورود مستقیم باشد مگر مدیر آن را تنظیم کند.
- یک اتاق یا thread پشتیبانی با slug دقیق `support` ایجاد کن تا مسیر موجود فرانت `/chat/support` باز شود.
- کاربر لاگین‌شده بتواند پیام خود را ببیند و برای پشتیبانی ارسال کند؛ مکالمات کاربران از یکدیگر جدا و برای کاربران دیگر قابل مشاهده نباشند.
- اگر معماری chat فعلی room عمومی است، endpoint اختصاصی امن پشتیبانی بساز و سازگاری مسیر slug را در serializer/view حفظ کن.

## ۷. پروفایل و تکمیل ثبت‌نام

- dashboard user باید حداقل `first_name`، `last_name`، `phone`، `avatar`، `is_verified` و `profile_completion` را برگرداند.
- completion بر اساس داده واقعی profile محاسبه شود، نه مقدار دلخواه کلاینت.
- endpointهای profile فعلی و تمام فیلدهای تکمیلی بدون تغییر باقی بمانند.

## ۸. CORS، CDN و پاسخ خطا

- origin `https://app.sokanex.com` مجاز باشد.
- OPTIONS برای endpointهای register/OTP/token درست پاسخ دهد.
- پاسخ همه خطاهای API، حتی 429 و 500 کنترل‌شده، JSON با Content-Type صحیح باشد.
- headerهای `Retry-After` برای throttle ارسال شود.
- تنظیمات cache طوری باشد که endpointهای auth و OTP هرگز cache نشوند (`Cache-Control: no-store`).

## ۹. تست‌ها و تحویل

تست‌های کامل اضافه کن برای:

- تمام قالب‌های شماره فارسی/عربی/+98/0098 و شماره نامعتبر؛
- ثبت‌نام موفق، duplicate، رمز ضعیف و تطابق password_confirm؛
- request OTP موفق و failure provider با HTTP 200/RetStatus ناموفق؛
- expiry، reuse، brute force، cooldown و throttle phone/IP؛
- verify موفق و صدور JWT؛
- عدم user enumeration؛
- ثبت device و activity؛
- CORS و JSON بودن خطاها؛
- عدم وجود credential در response/log؛
- حفظ تمام endpointها و تست‌های قبلی.

در پایان `manage.py check`، migration check، schema generation و کل test suite را اجرا کن. هیچ endpoint قبلی حذف یا تغییر نام نکند. سپس فهرست فایل‌های تغییرکرده، migrationها، envهای لازم، نمونه curl امن بدون secret و نتیجه دقیق تست‌ها را گزارش بده.
