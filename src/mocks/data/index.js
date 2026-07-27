export const roles = {
  SUPER_ADMIN: { key: "SUPER_ADMIN", label: "سوپر ادمین", subtitle: "مدیریت کامل، همه دسترسی‌ها", tone: "purple" },
  ADMIN: { key: "ADMIN", label: "مدیر ارشد", subtitle: "مدیریت محتوا و کاربران", tone: "blue" },
  TRADER: { key: "TRADER", label: "تریدر", subtitle: "تحلیل‌گر بازار", tone: "orange" },
  EMPLOYEE: { key: "EMPLOYEE", label: "کارمند", subtitle: "پشتیبانی و مدیریت محتوا", tone: "green" },
  USER: { key: "USER", label: "کاربر", subtitle: "مشتری داشبورد", tone: "slate" },
};

export const allRoles = Object.keys(roles);

export const capabilitiesMap = {
  SUPER_ADMIN: { can_submit_signals: true, can_review_signals: true, can_manage_content: true, can_manage_users: true, can_teach_academy: true, can_manage_academy: true, can_manage_roles: true },
  ADMIN: { can_submit_signals: false, can_review_signals: true, can_manage_content: true, can_manage_users: true, can_teach_academy: true, can_manage_academy: true, can_manage_roles: true },
  TRADER: { can_submit_signals: true, can_review_signals: false, can_manage_content: false, can_manage_users: false, can_teach_academy: false, can_manage_academy: false, can_manage_roles: false },
  EMPLOYEE: { can_submit_signals: false, can_review_signals: true, can_manage_content: true, can_manage_users: false, can_teach_academy: false, can_manage_academy: false, can_manage_roles: false },
  USER: { can_submit_signals: false, can_review_signals: false, can_manage_content: false, can_manage_users: false, can_teach_academy: false, can_manage_academy: false, can_manage_roles: false },
};

export const mockUser = {
  id: 1,
  username: "amir.rezaei",
  email: "amir@example.com",
  first_name: "امیر",
  last_name: "رضایی",
  phone: "09120000000",
  avatar: null,
  role: "TRADER",
  access_level: 3,
  custom_role: null,
  is_verified: true,
  is_active: true,
  created_at: "2026-07-15T10:00:00Z",
};

export const mockUsers = [
  { id: 1, username: "amir.rezaei", email: "amir@example.com", first_name: "امیر", last_name: "رضایی", role: "TRADER", access_level: 3, custom_role: null, is_active: true, is_verified: true, created_at: "2026-07-15T08:00:00Z" },
  { id: 2, username: "sara.m", email: "sara@example.com", first_name: "سارا", last_name: "محمدی", role: "USER", access_level: 2, custom_role: null, is_active: true, is_verified: true, created_at: "2026-07-16T09:00:00Z" },
  { id: 3, username: "mehdi.k", email: "mehdi@example.com", first_name: "مهدی", last_name: "کریمی", role: "EMPLOYEE", access_level: 4, custom_role: null, is_active: true, is_verified: true, created_at: "2026-07-17T10:00:00Z" },
  { id: 4, username: "n.ahmadi", email: "neda@example.com", first_name: "ندا", last_name: "احمدی", role: "USER", access_level: 1, custom_role: null, is_active: false, is_verified: false, created_at: "2026-07-18T11:00:00Z" },
  { id: 5, username: "super.admin", email: "admin@sokanex.com", first_name: "مدیر", last_name: "سیستم", role: "SUPER_ADMIN", access_level: 5, custom_role: null, is_active: true, is_verified: true, created_at: "2026-07-01T00:00:00Z" },
];

export const mockSignals = [
  { id: 1, title: "تحلیل بیتکوین در تایم فریم روزانه", symbol: "BTCUSDT", market: "crypto", direction: "buy", entry_price: "67240.00000000", stop_loss: "65000.00000000", take_profit: "71000.00000000", description: "شکست مقاومت 67K با حجم بالا", image: null, status: "approved", trader: "trader_ali", created_at: "2026-07-18T09:00:00Z" },
  { id: 2, title: "سیگنال خرید اتریوم", symbol: "ETHUSDT", market: "crypto", direction: "buy", entry_price: "3640.00000000", stop_loss: "3500.00000000", take_profit: "4000.00000000", description: "حمایت قوی در 3500", image: null, status: "approved", trader: "trader_sara", created_at: "2026-07-18T08:00:00Z" },
  { id: 3, title: "فروش سولانا در مقاومت", symbol: "SOLUSDT", market: "crypto", direction: "sell", entry_price: "154.80000000", stop_loss: "160.00000000", take_profit: "140.00000000", description: null, image: null, status: "pending", trader: "trader_mehdi", created_at: "2026-07-18T10:00:00Z" },
  { id: 4, title: "سیگنال طلا - خرید", symbol: "XAUUSD", market: "gold", direction: "buy", entry_price: "2420.50000000", stop_loss: "2390.00000000", take_profit: "2480.00000000", description: "اخبار فدرال رزرو", image: null, status: "approved", trader: "trader_ali", created_at: "2026-07-17T16:00:00Z" },
  { id: 5, title: "فروش EURUSD", symbol: "EURUSD", market: "forex", direction: "sell", entry_price: "1.0850", stop_loss: "1.0920", take_profit: "1.0720", description: null, image: null, status: "approved", trader: "trader_sara", created_at: "2026-07-17T12:00:00Z" },
];

export const mockArticles = [
  { id: 1, title: "تحلیل تکنیکال بیتکوین: مسیر ۱۰۰ هزار دلار", slug: "bitcoin-technical-analysis", summary: "بررسی مسیر بیتکوین تا مرز ۱۰۰ هزار دلار", content: "محتوای کامل مقاله...", cover_image: null, category: { id: 1, name: "تحلیل تکنیکال", slug: "technical" }, author: "امیر رضایی", status: "PUBLISHED", published_at: "2026-07-17T10:00:00Z", created_at: "2026-07-17T08:00:00Z" },
  { id: 2, title: "مدیریت سرمایه در معاملات: قانون طلایی ۲٪", slug: "risk-management-golden-rule", summary: "مدیریت سرمایه و تعیین حد ضرر", content: "محتوای مقاله...", cover_image: null, category: { id: 2, name: "مدیریت سرمایه", slug: "risk" }, author: "ندا احمدی", status: "PUBLISHED", published_at: "2026-07-16T14:00:00Z", created_at: "2026-07-16T10:00:00Z" },
  { id: 3, title: "روانشناسی ترید: کنترل احساسات", slug: "trading-psychology", summary: "کنترل احساسات در ترید", content: "محتوای مقاله...", cover_image: null, category: { id: 3, name: "روانشناسی ترید", slug: "psychology" }, author: "مهدی کریمی", status: "DRAFT", published_at: null, created_at: "2026-07-18T07:00:00Z" },
];

export const mockVideos = [
  { id: 1, title: "آموزش تحلیل تکنیکال با پرایس اکشن", slug: "price-action-course", summary: "دوره کامل پرایس اکشن از مبتدی تا پیشرفته", source_type: "EXTERNAL", external_url: "https://youtube.com/watch?v=example", thumbnail: null, duration_seconds: 5400, category: { id: 1, name: "تحلیل تکنیکال", slug: "technical" }, author: "امیر رضایی", status: "PUBLISHED", published_at: "2026-07-16T10:00:00Z", created_at: "2026-07-16T08:00:00Z" },
  { id: 2, title: "تحلیل فاندامنتال بازارهای مالی", slug: "fundamental-analysis", summary: "معرفی شاخص‌های اقتصادی", source_type: "UPLOAD", external_url: null, thumbnail: null, duration_seconds: 3600, category: { id: 2, name: "تحلیل فاندامنتال", slug: "fundamental" }, author: "سارا محمدی", status: "PUBLISHED", published_at: "2026-07-15T14:00:00Z", created_at: "2026-07-15T10:00:00Z" },
  { id: 3, title: "استراتژی اسکالپینگ در بازار ارز دیجیتال", slug: "scalping-strategy", summary: "استراتژی اسکالپ", source_type: "EXTERNAL", external_url: "https://youtube.com/watch?v=example2", thumbnail: null, duration_seconds: 2400, category: { id: 3, name: "اسکالپینگ", slug: "scalping" }, author: "مهدی کریمی", status: "DRAFT", published_at: null, created_at: "2026-07-18T06:00:00Z" },
];

export const mockBrokers = [
  { id: 1, name: "Binance", slug: "binance", short_description: "بزرگترین صرافی جهان", description: "صرافی بایننس با پشتیبانی از بیش از ۳۵۰ ارز دیجیتال", logo: null, website_url: "https://binance.com", registration_url: "https://binance.com/register", support_url: "https://binance.com/support", country: "Global", regulation: "Multiple", minimum_deposit: "10.00", rating: "4.8", features: ["حساب دمو", "کپی تریدینگ", "اپلیکیشن موبایل", "API معاملاتی"], is_active: true, sort_order: 1 },
  { id: 2, name: "Bitpin", slug: "bitpin", short_description: "صرافی ایرانی", description: "خرید و فروش ارز دیجیتال برای کاربران ایرانی", logo: null, website_url: "https://bitpin.ir", registration_url: null, support_url: null, country: "Iran", regulation: "-", minimum_deposit: "10.00", rating: "4.2", features: ["احراز هویت سریع", "کیف پول تومانی"], is_active: true, sort_order: 2 },
  { id: 3, name: "Nobitex", slug: "nobitex", short_description: "نوبیتکس", description: "بازار معتبر ارز دیجیتال ایران", logo: null, website_url: "https://nobitex.ir", registration_url: null, support_url: null, country: "Iran", regulation: "-", minimum_deposit: "5.00", rating: "4.0", features: ["پشتیبانی ۲۴/۷", "واریز و برداشت ریالی"], is_active: true, sort_order: 3 },
];

export const mockChatRooms = [
  { id: 1, name: "گفتگوی عمومی", slug: "public-chat", description: "بحث آزاد معاملاتی", image: null, is_public: true, member_count: 42, is_member: true, created_at: "2026-07-10T10:00:00Z" },
  { id: 2, name: "تحلیل تکنیکال", slug: "technical-chat", description: "گروه تحلیل تکنیکال", image: null, is_public: true, member_count: 28, is_member: true, created_at: "2026-07-11T10:00:00Z" },
  { id: 3, name: "سیگنال VIP", slug: "vip-signals", description: "سیگنال‌های ویژه", image: null, is_public: true, member_count: 15, is_member: false, created_at: "2026-07-12T10:00:00Z" },
];

export const mockChatMessages = [
  { id: 1, sender: "کاربر", text: "سلام. تحلیل بیتکوین رو دیدید؟", attachment: null, reply_to: null, reply_to_text: null, is_deleted: false, created_at: "2026-07-18T09:30:00Z" },
  { id: 2, sender: "شما", text: "بله، به نظر میاد مقاومت ۶۷K شکسته بشه صعودی میشه", attachment: null, reply_to: null, reply_to_text: null, is_deleted: false, created_at: "2026-07-18T09:32:00Z" },
];

export const mockNotifications = [
  { id: 1, title: "سیگنال جدید", message: "سیگنال خرید بیتکوین منتشر شد.", notification_type: "SIGNAL", recipient: null, target_role: "", target_url: "/signals/1", created_by: "امیر", is_read: false, created_at: "2026-07-18T09:00:00Z" },
  { id: 2, title: "وبینار آموزشی", message: "وبینار تحلیل بازار امشب ساعت ۱۸ برگزار می‌شود.", notification_type: "INFO", recipient: null, target_role: "", target_url: "/live/1", created_by: "admin", is_read: true, created_at: "2026-07-18T08:00:00Z" },
  { id: 3, title: "ویدیوی جدید", message: "ویدیوی جدیدی از دوره پرایس اکشن آپلود شد", notification_type: "VIDEO", recipient: null, target_role: "", target_url: "/videos/1", created_by: "امیر", is_read: false, created_at: "2026-07-18T07:00:00Z" },
];

export const mockWallet = { id: 1, balance: "12845.60000000", currency: "USDT", updated_at: "2026-07-18T10:00:00Z" };

export const mockTransactions = [
  { id: 1, reference: "txn-001", transaction_type: "CREDIT", status: "COMPLETED", amount: "5000.00000000", balance_after: "17845.60000000", description: "واریز کیف پول", created_at: "2026-07-15T08:00:00Z" },
  { id: 2, reference: "txn-002", transaction_type: "DEBIT", status: "COMPLETED", amount: "500.00000000", balance_after: "17345.60000000", description: "برداشت از کیف پول", created_at: "2026-07-16T10:00:00Z" },
  { id: 3, reference: "txn-003", transaction_type: "CREDIT", status: "COMPLETED", amount: "30000.00000000", balance_after: "12845.60000000", description: "واریز کیف پول", created_at: "2026-07-18T10:00:00Z" },
];

export const mockLiveEvents = [
  { id: 1, title: "تحلیل بازار امروز", slug: "market-analysis-live", thumbnail: null, starts_at: "2026-07-18T18:00:00Z", ends_at: "2026-07-18T20:00:00Z", status: "SCHEDULED", host: "امیر رضایی", is_live_now: false },
  { id: 2, title: "دوره آموزشی پرایس اکشن", slug: "price-action-live", thumbnail: null, starts_at: "2026-07-20T15:00:00Z", ends_at: "2026-07-20T17:00:00Z", status: "SCHEDULED", host: "سارا محمدی", is_live_now: false },
];

export const mockCourses = [
  { id: 1, title: "معماری معامله‌گری حرفه‌ای", slug: "professional-trading-architecture", description: "از ساخت پلن معاملاتی تا مدیریت ریسک و اجرای منظم در بازارهای مالی.", cover_image: null, instructor: "academy-admin", status: "PUBLISHED", allowed_levels: [1, 2, 3, 4, 5], sessions_count: 3, created_at: "2026-07-12T08:00:00Z", updated_at: "2026-07-20T08:00:00Z" },
  { id: 2, title: "پرایس اکشن پیشرفته", slug: "advanced-price-action", description: "خوانش رفتار قیمت، ساختار بازار و نقاط ورود با احتمال موفقیت بالاتر.", cover_image: null, instructor: "teacher", status: "PUBLISHED", allowed_levels: [3, 4, 5], sessions_count: 2, created_at: "2026-07-14T08:00:00Z", updated_at: "2026-07-21T08:00:00Z" },
  { id: 3, title: "مدیریت سرمایه برای بازارهای پرنوسان", slug: "risk-management", description: "چارچوب عملی کنترل ریسک، اندازه موقعیت و حفاظت از سرمایه.", cover_image: null, instructor: "academy-admin", status: "DRAFT", allowed_levels: [2, 3, 4, 5], sessions_count: 1, created_at: "2026-07-18T08:00:00Z", updated_at: "2026-07-22T08:00:00Z" },
];

export const mockCourseSessions = {
  "professional-trading-architecture": [
    { id: 1, course: "professional-trading-architecture", title: "ساخت ذهنیت و چارچوب معامله‌گر", order: 1, video_url: "https://www.youtube.com/embed/ysz5S6PUM-U", text: "در این جلسه با اجزای اصلی یک سیستم معاملاتی حرفه‌ای آشنا می‌شوید.", image: null, is_published: true },
    { id: 2, course: "professional-trading-architecture", title: "طراحی پلن معاملاتی", order: 2, video_url: "", text: "قواعد ورود، خروج، اندازه موقعیت و ژورنال معاملاتی را طراحی می‌کنیم.", image: null, is_published: true },
    { id: 3, course: "professional-trading-architecture", title: "بازبینی و بهینه‌سازی", order: 3, video_url: "", text: "روش سنجش عملکرد و بهبود مستمر استراتژی.", image: null, is_published: true },
  ],
  "advanced-price-action": [
    { id: 4, course: "advanced-price-action", title: "ساختار بازار", order: 1, video_url: "", text: "شناخت روند، شکست ساختار و نواحی کلیدی.", image: null, is_published: true },
    { id: 5, course: "advanced-price-action", title: "نقدینگی و ورود", order: 2, video_url: "", text: "تحلیل نقدینگی و طراحی نقطه ورود.", image: null, is_published: true },
  ],
};

export const mockUpgradeRequests = [
  { id: 1, request_type: "UPGRADE", requested_level: 4, message: "برای دسترسی به دوره‌های پیشرفته", status: "PENDING", admin_note: "", reviewed_by: null, reviewed_at: null, created_at: "2026-07-22T08:00:00Z", updated_at: "2026-07-22T08:00:00Z" },
];

export const mockPlatformRoles = [
  { id: 1, name: "مدرس آکادمی", slug: "academy-teacher", description: "امکان ایجاد دوره و مدیریت جلسات", permissions: ["ACADEMY_TEACH"], is_active: true, users_count: 2 },
  { id: 2, name: "ناظر محتوا", slug: "content-supervisor", description: "مدیریت محتوای پلتفرم", permissions: ["CONTENT_MANAGE", "CONTENT_VIEW_ALL"], is_active: true, users_count: 1 },
];

function paginate(arr, page = 1, pageSize = 20) {
  const start = (page - 1) * pageSize;
  const results = arr.slice(start, start + pageSize);
  return { count: arr.length, next: results.length === pageSize ? true : null, previous: page > 1 ? true : null, results };
}

export async function mockDashboard(role = "TRADER") {
  const cap = capabilitiesMap[role] || capabilitiesMap.USER;
  const userWithRole = { ...mockUser, role, access_level: role === "SUPER_ADMIN" ? 5 : mockUser.access_level };
  return {
    success: true,
    message: "Dashboard loaded successfully",
    data: {
      user: userWithRole,
      stats: { wallet_balance: mockWallet.balance, wallet_currency: "USDT", signals: 12, my_signals: 3, pending_signals: 1, articles: 15, videos: 8, notifications: 4, unread_notifications: 2, chat_rooms: 3, live_events: 1, upcoming_live_events: 2, academy: 2 },
      capabilities: cap,
      recent_signals: mockSignals.slice(0, 3),
      recent_articles: mockArticles.slice(0, 2),
      recent_videos: mockVideos.slice(0, 2),
      recent_notifications: mockNotifications.slice(0, 3),
      chat_rooms: mockChatRooms.slice(0, 2),
      live_events: mockLiveEvents.filter((e) => e.status === "LIVE"),
      upcoming_live_events: mockLiveEvents.filter((e) => e.status === "SCHEDULED"),
    },
  };
}

export function mockPaginated(data, page) {
  return { data: paginate(data, page) };
}

export function mockLoginResponse(role = "TRADER") {
  return {
    data: {
      refresh: "mock-refresh-token",
      access: "mock-access-token",
      user: { ...mockUser, role },
    },
  };
}

export const mockArticleCategories = [
  { id: 1, name: "تحلیل تکنیکال", slug: "technical" },
  { id: 2, name: "مدیریت سرمایه", slug: "risk" },
  { id: 3, name: "روانشناسی ترید", slug: "psychology" },
];

export const mockVideoCategories = [
  { id: 1, name: "تحلیل تکنیکال", slug: "technical" },
  { id: 2, name: "تحلیل فاندامنتال", slug: "fundamental" },
  { id: 3, name: "اسکالپینگ", slug: "scalping" },
];
