import CrudManager from '../../components/CrudManager'
import livestreamApi from '../../api/livestream.api'

const fields = [
  { name: 'title', label: 'عنوان لایو', required: true },
  { name: 'description', label: 'توضیحات', type: 'textarea' },
  { name: 'thumbnail', label: 'تصویر لایو', type: 'file' },
  { name: 'host', label: 'میزبان', type: 'user' },
  { name: 'starts_at', label: 'زمان شروع', type: 'datetime-local', required: true },
  { name: 'ends_at', label: 'زمان پایان (اختیاری)', type: 'datetime-local' },
  { name: 'stream_url', label: 'آدرس پخش', type: 'url' },
  { name: 'replay_url', label: 'آدرس بازپخش', type: 'url' },
  { name: 'status', label: 'وضعیت', type: 'select', defaultValue: 'SCHEDULED', options: [{ value: 'SCHEDULED', label: 'زمان‌بندی‌شده' }, { value: 'LIVE', label: 'در حال پخش' }, { value: 'ENDED', label: 'پایان‌یافته' }, { value: 'CANCELLED', label: 'لغوشده' }] },
  { name: 'allowed_levels', label: 'سطوح دسترسی', type: 'levels', defaultValue: [1, 2, 3, 4, 5] },
  { name: 'is_active', label: 'فعال', type: 'select', defaultValue: 'true', options: [{ value: 'true', label: 'فعال' }, { value: 'false', label: 'غیرفعال' }] },
]

export default function LiveManagementPage() {
  return <CrudManager title="مدیریت لایوها" description="رویدادهای زنده را ایجاد، ویرایش و مدیریت کنید." api={livestreamApi} fields={fields}/>
}
