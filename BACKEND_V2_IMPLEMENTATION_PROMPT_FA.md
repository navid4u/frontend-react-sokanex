# پرامپت نهایی توسعه بک‌اند سوکانکس برای فرانت V2

این متن را بدون کم‌کردن جزئیات به عامل توسعه بک‌اند بدهید:

---

پروژه Django/DRF فعلی سوکانکس را توسعه بده، بدون حذف، تغییر نام یا شکستن هیچ endpoint قبلی. قراردادهای زیر برای فرانت React جدید لازم‌اند. ابتدا مدل‌ها و endpointهای فعلی را بررسی کن و در صورت وجود قابلیت معادل، همان را سازگار کن؛ endpoint تکراری نساز. تمام responseها با الگوی فعلی پروژه (`success`, `message`, `data`, `errors`) سازگار باشند. همه زمان‌ها ISO-8601 و timezone-aware، همه لیست‌ها paginated و تمام دسترسی‌های مدیریتی permission-based باشند. برای هر بخش migration، serializer validation، OpenAPI schema و تست‌های موفق/ناموفق/permission بنویس.

## 1. داشبورد مالی و اتصال بروکر

`GET /api/dashboard/` را بدون حذف فیلدهای قبلی با این فیلد تکمیل کن:

```json
{
  "finance": {
    "connected": false,
    "broker_connected": false,
    "balance": "0.00",
    "equity": "0.00",
    "currency": "USD",
    "chart": [0, 0, 0, 0, 0, 0, 0],
    "updated_at": "2026-08-04T12:00:00+03:30"
  }
}
```

در نبود حساب متصل، صفر برگردان؛ مقدار جعلی نساز.

`GET /api/accounts/broker-connection/`

`POST /api/accounts/broker-connection/` با `multipart/form-data` و فیلدهای `broker_name`, `account_number`, `referral_code`, `document`. وضعیت‌ها: `not_started`, `pending`, `rejected`, `connected`. پاسخ شامل `status`, `rejection_reason`, `submitted_at`, `reviewed_at`, `broker_name`, `account_number`, `referral_code`, `document_url` باشد. کاربر فقط رکورد خودش و مدیر مجاز همه رکوردها را ببیند. endpointهای مدیریتی list/detail/review نیز اضافه شوند. فایل فقط image/PDF، محدودیت حجم و MIME واقعی کنترل شود.

## 2. قیمت لحظه‌ای داخلی

`GET /api/market/quotes/?symbols=usd-irr,gold-18k,half-coin,coin-emami,car-index,tedpix`

```json
{
  "updated_at": "...",
  "results": [{
    "symbol": "usd-irr",
    "name": "دلار",
    "price": 0,
    "unit": "تومان",
    "change": 0,
    "change_percent": 0,
    "market_status": "open|closed|delayed",
    "source_timestamp": "..."
  }]
}
```

فرانت نباید کلید سرویس شخص ثالث داشته باشد. Provider قانونی/مجاز، timeout، retry محدود، circuit breaker، cache (ترجیحاً Redis)، rate limit و ثبت زمان داده در بک‌اند پیاده شود. اگر provider قطع است، پاسخ 503 ساختاریافته بده یا آخرین cache را با `is_stale: true` برگردان. داده یا قیمت ساختگی ممنوع است. منبع و مجوز نمایش داده مستند شود.

## 3. سیگنال حرفه‌ای

مدل/serializer سیگنال را با حفظ فیلدهای قبلی تکمیل کن: `signal_id` یکتا و خوانا، `symbol`, `order_type` (`market`, `limit`, `stop`), `direction`, `timeframe`, `entry_price`, `stop_loss`, `take_profit`, `status` (`active`, `successful`, `failed`, `cancelled`), `result_price`, `result_percent`, `closed_at`.

`GET /api/signals/` باید فیلتر `market`, `status`, `symbol`, `ordering`, pagination و خلاصه تعداد وضعیت‌ها را پشتیبانی کند. `GET /api/signals/{id}/` علاوه بر فیلدها آرایه `updates` بدهد.

مدل SignalUpdate و endpointهای زیر:

- `GET/POST /api/signals/{id}/updates/`
- `PATCH/DELETE /api/signals/{id}/updates/{update_id}/`

فیلد update: `id`, `title`, `message`, `status`, `image`, `audio`, `created_at`, `author`. پیام‌هایی مانند Risk Free باید به عنوان update واقعی ذخیره شوند. نتیجه موفق/ناموفق فقط توسط نقش مجاز ثبت شود و audit log داشته باشد.

## 4. کانال VIP سیگنال

`GET /api/channels/vip-signals/?page=1&page_size=20`

مدل ChannelPost مشترک با فیلدهای `id`, `channel`, `title`, `body`, `image`, `video`, `audio`, `cover`, `author`, `author_name`, `published_at`, `is_pinned`, `signal`, `signal_status`, `signal_status_display`. فقط داده واقعی. pagination و ordering پین‌شده/جدیدترین. endpointهای CRUD مدیریتی و permission جداگانه ایجاد شوند.

برای real-time یک WebSocket امن با Django Channels ارائه کن:

`wss://api.sokanex.com/ws/channels/vip-signals/?token=<short-lived-ticket>`

JWT خام در query دائمی قرار نگیرد؛ endpoint صدور ticket کوتاه‌عمر بساز. eventها: `post.created`, `post.updated`, `post.deleted`, `signal.updated`. fallback polling نیز ممکن باشد.

## 5. کانال تحلیل داخلی

`GET /api/channels/internal-analysis/?page=1&page_size=20&scope=gold`

از همان ChannelPost استفاده کن. حوزه‌ها: `dollar`, `gold`, `stock`, `housing`. پاسخ علاوه بر موارد بالا `scope`, `scope_display` بدهد. تعداد اعضا فقط در صورت وجود membership واقعی برگردد؛ عدد جعلی ممنوع. CRUD مدیریت، upload تصویر/ویدئو/صوت و WebSocket مشابه کانال VIP.

## 6. تقویم اقتصادی

`GET /api/market/economic-calendar/?date=2026-08-04&currency=USD&impact=high&timezone=Asia/Tehran`

پاسخ paginated شامل `id`, `datetime`, `currency`, `impact` (`low`, `medium`, `high`), `impact_display`, `title`, `actual`, `forecast`, `previous`, `unit`, `source_timestamp`. دریافت داده فقط در سرور از API دارای مجوز؛ Scrape مستقیم Forex Factory یا Scrape در فرانت ممنوع. timezone ورودی با zoneinfo اعتبارسنجی شود. cache و stale marker مانند قیمت‌ها.

## 7. پشتیبانی زنده با اکانت support

اکانت سیستمی `support` را با migration یا management command idempotent ایجاد/تأیید کن؛ رمز ثابت در کد ممنوع. هر کاربر یک conversation پشتیبانی فعال داشته باشد.

- `GET /api/support/conversation/` ایجاد یا دریافت اتاق خود کاربر
- `GET /api/support/conversations/{id}/messages/?cursor=...`
- `POST /api/support/conversations/{id}/messages/` با متن و attachment اختیاری
- `POST /api/support/conversations/{id}/read/`
- endpointهای صف پشتیبانی برای نقش SUPPORT/ADMIN

پاسخ پیام: `id`, `text`, `attachment`, `sender`, `is_mine`, `created_at`, `delivered_at`, `read_at`. WebSocket با ticket کوتاه‌عمر، event تایپ‌کردن، ارسال، delivered و read. کاربر نباید conversation دیگران را بخواند. محدودیت MIME/حجم، rate limit و sanitize محتوا الزامی است.

## 8. آموزش چندرسانه‌ای، سهمیه و آزمون

endpointهای فعلی Academy حفظ شوند. Session را با `media_type` (`video`, `audio`, `text`, `live`), `video_file`, `audio_file`, `cover`, `duration_seconds`, `playback_speeds`, `is_locked`, `lock_reason`, `unlock_at` تکمیل کن. فایل‌ها streaming با Range Request و دسترسی JWT/signed URL کوتاه‌عمر ارائه شوند.

Enrollment/Progress پاسخ دهد: `completed_sessions`, `total_sessions`, `weekly_used`, `weekly_limit`, `monthly_used`, `monthly_limit`, `next_session`, `locked_reason`.

Quiz:

- `GET /api/academy/sessions/{id}/quiz/` بدون پاسخ صحیح
- `POST /api/academy/quizzes/{id}/attempts/` با answers
- `GET /api/academy/quizzes/{id}/attempts/mine/`

پاسخ attempt: `score`, `passed`, `required_score`, `attempt_number`, `next_attempt_at`. تا قبولی، جلسات وابسته واقعاً در permission سرور قفل باشند؛ صرفاً UI lock کافی نیست. پنل CRUD آزمون/سؤال/گزینه برای مدرس مجاز ایجاد شود.

## 9. Live Trade

مدل لایو وضعیت‌های `scheduled`, `live`, `ended`, `disabled`، `starts_at`, `ended_at`, `provider_join_url`, `viewer_count` واقعی و permissionها را داشته باشد. endpoint قبلی join حفظ شود و این موارد اضافه شوند:

- `GET /api/livestream/{slug}/presence/`
- `POST /api/livestream/{slug}/speak-requests/`
- `PATCH /api/livestream/{slug}/speak-requests/{id}/`
- `POST /api/livestream/{slug}/participants/{id}/mute/`
- `DELETE /api/livestream/{slug}/participants/{id}/`
- chat paginated و WebSocket room

کنترل host فقط برای permission مشخص، audience فقط join/chat/request. تعداد حاضرین از presence واقعی باشد و عدد غیرواقعی تولید نشود. اتصال الوکام و secrets فقط در بک‌اند/پنل ادمین و encrypted-at-rest بماند.

## 10. ثبت‌نام ساده

endpoint ثبت‌نام فعلی payload زیر را بدون `password_confirm` قبول کند:

```json
{
  "first_name": "علی",
  "last_name": "احمدی",
  "phone": "09121234567",
  "username": "09121234567",
  "password": "Secure123!"
}
```

شماره‌های فارسی/عربی به لاتین normalize شوند، فرمت `09xxxxxxxxx` و `+989xxxxxxxxx` به فرم canonical واحد تبدیل شود، username کاربر جدید همان شماره canonical باشد، uniqueness اتمیک باشد و خطای validation با نام دقیق فیلد برگردد. کاربران قدیمی با username قبلی همچنان از `POST /api/token/` وارد شوند. قرارداد login تغییر نکند: `username`, `password`.

## 11. امنیت، فایل و عملیات

- تمام secretهای provider در env/admin encrypted و هرگز در response/log نباشند.
- CORS فقط originهای مجاز از جمله `https://app.sokanex.com`.
- media تازه‌ساخته‌شده permission سیستم‌عامل/umask صحیح داشته باشد؛ وب‌سرور نباید برای هر فایل جدید نیازمند chmod دستی باشد.
- filename تصادفی، MIME واقعی، محدودیت حجم، malware scanning در صورت امکان.
- عملیات upload طولانی async/resumable یا با timeout مناسب reverse proxy؛ پاسخ خطای قابل تشخیص با code مثل `UPLOAD_TOO_LARGE`, `PROVIDER_TIMEOUT`.
- Swagger/OpenAPI برای همه endpointها و نمونه response.
- تست integration برای CORS، JWT، object-level permission، pagination، upload، WebSocket ticket و race condition.
- پس از پیاده‌سازی: `makemigrations --check`, `migrate`, `check`, کل test suite و schema generation اجرا و نتیجه گزارش شود.

## 12. خبرخوان مالی RSS

یک aggregator سروری ایجاد کن؛ فرانت نباید RSS سایت‌ها را مستقیماً fetch یا parse کند.

`GET /api/market/news/?limit=20&language=fa|en`

پاسخ:

```json
{
  "updated_at": "2026-08-08T12:00:00+03:30",
  "results": [{
    "id": "stable-hash",
    "title": "...",
    "summary": "خلاصه یک یا دو خطی خود فید",
    "url": "https://source.example/article",
    "source_name": "نام منبع",
    "language": "fa",
    "published_at": "..."
  }]
}
```

حداقل ۵ خبر فارسی و ۵ خبر انگلیسی تازه برگردان. فقط RSS رسمی یا منبعی که اجازه بازنشر عنوان/خلاصه و لینک را می‌دهد استفاده شود. متن کامل مقاله کپی نشود. URL فقط `https` و پس از جلوگیری از `javascript:` و open redirect ذخیره شود. HTML خلاصه sanitize و به متن ساده تبدیل شود. Feedها با timeout، User-Agent مشخص، retry محدود، deduplication بر اساس canonical URL/GUID و cache حداقل ۵ دقیقه خوانده شوند. اگر یک منبع قطع شد، بقیه منابع همچنان پاسخ داده شوند. زمان انتشار و زمان آخرین fetch ثبت شود. منابع و شرایط استفاده در پنل ادمین قابل مدیریت باشند.

منابع نمونه فقط پس از بررسی مجوز RSS: منابع معتبر اقتصادی فارسی دارای RSS رسمی؛ برای منابع بین‌المللی RSS رسمی Reuters/Thomson Reuters یا سرویس‌های دارای اجازه Syndication. Scrape مستقیم صفحات خبری ممنوع است.

## 13. پایداری نشست

فرانت access token را پیش از انقضا با refresh token تمدید می‌کند؛ بک‌اند باید lifetime مناسب محصول داشته باشد:

```python
SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=30),
    "ROTATE_REFRESH_TOKENS": True,
    "BLACKLIST_AFTER_ROTATION": True,
    "UPDATE_LAST_LOGIN": True,
}
```

این مقادیر نمونه‌اند؛ با سیاست امنیتی نهایی هماهنگ شوند. refresh token فقط در logout واقعی، تغییر رمز، حذف دستگاه یا رخداد امنیتی revoke شود. خطای شبکه/۵xx نباید نشست را logout کند. `POST /api/token/refresh/` در صورت rotation باید refresh جدید را نیز برگرداند. محدودیت دستگاه و عمر نشست در `/api/accounts/security/settings/` اعمال شود و مقدار پیش‌فرض باعث خروج چند دقیقه‌ای کاربر نشود.

## 14. Providerهای قیمت بازار

`GET /api/market/quotes/` بدون الزام query parameter باید همه نمادهای پایه را برگرداند: `usd-irr`, `gold-18k`, `half-coin`, `coin-emami`, `car-index`, `tedpix`. قرارداد response در بخش ۲ حفظ شود.

برای جلوگیری از خالی‌شدن داشبورد، Provider chain سروری پیاده کن: Provider اصلی دارای مجوز برای بازار ایران (برای نمونه سرویس‌هایی مانند IranMarketData، بها۲۴، Bonbast یا Navasan پس از خرید پلن/بررسی مجوز) + Provider ثانویه + آخرین cache معتبر. برای طلای جهانی می‌توان از Gold API یا Provider مجاز مشابه استفاده کرد، اما تبدیل طلای جهانی به قیمت بازار ایران جایگزین قیمت واقعی داخلی نیست. پاسخ باید `source`, `source_timestamp`, `is_stale`, `stale_age_seconds` داشته باشد. اگر همه Providerها قطع‌اند، آخرین cache با `is_stale: true` برگردد و فقط اگر هیچ cacheای وجود ندارد 503 بدهد. API keyها فقط در بک‌اند باشند.

تنظیم اجرایی پیشنهادی:

- کلید BRSAPI فقط در environment سرور با نام `BRSAPI_API_KEY` ذخیره شود و هرگز در response، schema، log یا کد React قرار نگیرد.
- upstreamهای BRSAPI عبارت‌اند از `/Api/Market/Gold_Currency.php`، `/Api/Market/Cryptocurrency.php` و `/Api/Market/Commodity.php` روی دامنه `https://brsapi.ir` با پارامتر سروری `key`.
- fallback بدون کلید TGJU برابر `https://call5.tgju.org/ajax.json` است.
- نگاشت TGJU: `price_dollar_rl`→`usd-irr`، `geram18`→`gold-18k`، داده سکه امامی→`coin-emami` و `nim`→`half-coin`.
- TGJU مبالغ داخلی را ریال می‌دهد؛ برای response تومانی بر ۱۰ تقسیم شود و `unit="تومان"` صریح باشد.
- timeout هر provider حداکثر ۸ ثانیه، retry حداکثر یک‌بار، circuit breaker و Redis cache دو دقیقه‌ای اعمال شود.

در پایان دقیقاً فهرست endpointهای نهایی، migrationها، envهای جدید، دستورات deploy برای Apache+Gunicorn+Django Channels، و هر تفاوت قرارداد با متن بالا را گزارش کن تا فرانت در یک مرحله نهایی متصل شود.

---

## متغیرهای پیشنهادی محیطی بک‌اند

نام دقیق را با استاندارد پروژه هماهنگ کنید:

```env
MARKET_DATA_PROVIDER=...
MARKET_DATA_API_KEY=...
ECONOMIC_CALENDAR_PROVIDER=...
ECONOMIC_CALENDAR_API_KEY=...
REDIS_URL=redis://127.0.0.1:6379/1
CHANNEL_TICKET_TTL_SECONDS=60
MEDIA_MAX_IMAGE_MB=10
MEDIA_MAX_AUDIO_MB=50
MEDIA_MAX_VIDEO_MB=1024
SUPPORT_USERNAME=support
```

کلیدها نباید در فرانت Vite قرار بگیرند.
