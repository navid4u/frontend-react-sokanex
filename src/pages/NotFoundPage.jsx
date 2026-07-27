import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="page" dir="rtl">
      <section className="page-title">
        <div>
          <h1>۴۰۴</h1>
          <p className="muted">صفحه مورد نظر یافت نشد</p>
        </div>
      </section>

      <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>🔍</div>
        <h2 style={{ marginBottom: '0.75rem' }}>صفحه مورد نظر یافت نشد</h2>
        <p className="muted" style={{ marginBottom: '2rem', maxWidth: '480px', margin: '0 auto 2rem' }}>
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.
        </p>
        <Link to="/dashboard" className="btn btn-primary">
          بازگشت به داشبورد
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;

