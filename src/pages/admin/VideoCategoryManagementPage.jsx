import CategoryManager from '../../components/CategoryManager'
import videosApi from '../../api/videos.api'
export default function VideoCategoryManagementPage() { return <CategoryManager title="دسته‌بندی ویدئوها" api={videosApi} /> }
