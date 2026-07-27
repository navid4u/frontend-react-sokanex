import CrudManager from '../../components/CrudManager'
import chatApi from '../../api/chat.api'
const managementApi = { ...chatApi, manage: chatApi.rooms }
const fields = [{ name: 'name', label: 'نام اتاق', required: true }, { name: 'description', label: 'توضیحات', type: 'textarea' }, { name: 'image', label: 'تصویر اتاق', type: 'file' }, { name: 'is_public', label: 'دسترسی', type: 'select', defaultValue: 'true', options: [{ value: 'true', label: 'عمومی' }, { value: 'false', label: 'خصوصی' }] }, { name: 'is_active', label: 'وضعیت', type: 'select', defaultValue: 'true', options: [{ value: 'true', label: 'فعال' }, { value: 'false', label: 'غیرفعال' }] }]
export default function ChatManagementPage() { return <CrudManager title="مدیریت گفت‌وگوها" description="اتاق‌های گفتگو و دسترسی اعضا را مدیریت کنید." api={managementApi} fields={fields} /> }
