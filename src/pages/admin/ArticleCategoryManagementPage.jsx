import CategoryManager from '../../components/CategoryManager'
import articlesApi from '../../api/articles.api'
export default function ArticleCategoryManagementPage() { return <CategoryManager title="دسته‌بندی مقالات" api={articlesApi} /> }
