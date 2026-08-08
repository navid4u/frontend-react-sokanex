import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './auth/AuthProvider'
import { ProtectedRoute, RoleGuard } from './auth/ProtectedRoute'
import AppLayout from './components/AppLayout'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import SignalsPage from './pages/SignalsPage'
import SignalDetailPage from './pages/SignalDetailPage'
import SubmitSignalPage from './pages/SubmitSignalPage'
import MySignalsPage from './pages/MySignalsPage'
import PendingSignalsPage from './pages/admin/PendingSignalsPage'
import ArticlesPage from './pages/ArticlesPage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import ArticleManagementPage from './pages/admin/ArticleManagementPage'
import ArticleCategoryManagementPage from './pages/admin/ArticleCategoryManagementPage'
import VideosPage from './pages/VideosPage'
import VideoDetailPage from './pages/VideoDetailPage'
import VideoManagementPage from './pages/admin/VideoManagementPage'
import VideoCategoryManagementPage from './pages/admin/VideoCategoryManagementPage'
import BrokersPage from './pages/BrokersPage'
import BrokerDetailPage from './pages/BrokerDetailPage'
import BrokerManagementPage from './pages/admin/BrokerManagementPage'
import ChatPage from './pages/ChatPage'
import ChatRoomPage from './pages/ChatRoomPage'
import LivePage from './pages/LivePage'
import LiveDetailPage from './pages/LiveDetailPage'
import WalletPage from './pages/WalletPage'
import NotificationsPage from './pages/NotificationsPage'
import NotificationDetailPage from './pages/NotificationDetailPage'
import NotificationManagementPage from './pages/admin/NotificationManagementPage'
import UserManagementPage from './pages/admin/UserManagementPage'
import LiveManagementPage from './pages/admin/LiveManagementPage'
import ChatManagementPage from './pages/admin/ChatManagementPage'
import NotFoundPage from './pages/NotFoundPage'
import AcademyPage from './pages/AcademyPage'
import CourseDetailPage from './pages/CourseDetailPage'
import UpgradePage from './pages/UpgradePage'
import UpgradeManagementPage from './pages/admin/UpgradeManagementPage'
import RolesManagementPage from './pages/admin/RolesManagementPage'
import AcademyManagementPage from './pages/admin/AcademyManagementPage'
import AcademySessionsPage from './pages/admin/AcademySessionsPage'
import PwaUpdater from './components/PwaUpdater'
import SettingsPage from './pages/SettingsPage'
import HelpCenterPage from './pages/HelpCenterPage'
import HelpTopicPage from './pages/HelpTopicPage'
import AiAssistantPage from './pages/AiAssistantPage'
import AppearanceSettingsPage from './pages/AppearanceSettingsPage'
import ActivityPage from './pages/ActivityPage'
import SecurityPage from './pages/SecurityPage'
import BadgesPage from './pages/BadgesPage'
import SocialFeedPage from './pages/SocialFeedPage'
import SavedPostsPage from './pages/SavedPostsPage'
import BadgeManagementPage from './pages/admin/BadgeManagementPage'
import AdminPanelPage from './pages/admin/AdminPanelPage'
import ChannelFeedPage from './pages/ChannelFeedPage'
import EconomicCalendarPage from './pages/EconomicCalendarPage'
import BrokerConnectionPage from './pages/BrokerConnectionPage'
import SupportLauncherPage from './pages/SupportLauncherPage'
import './App.css'

export default function App() {
  const { loading } = useAuth()

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', height: '100vh', fontFamily: 'Vazirmatn, sans-serif', fontSize: 14 }}>
        در حال بارگذاری...
      </div>
    )
  }

  return <>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/welcome" element={<Navigate to="/login" replace />} />
      <Route path="/start" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="admin" element={<AdminPanelPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="settings/appearance" element={<AppearanceSettingsPage />} />
        <Route path="settings/security" element={<SecurityPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="badges" element={<BadgesPage />} />
        <Route path="help" element={<HelpCenterPage />} />
        <Route path="help/:topic" element={<HelpTopicPage />} />
        <Route path="assistant" element={<AiAssistantPage />} />
        <Route path="upgrade" element={<UpgradePage />} />
        <Route path="academy" element={<AcademyPage />} />
        <Route path="academy/:slug" element={<CourseDetailPage />} />
        <Route path="signals" element={<SignalsPage />} />
        <Route path="signals/vip" element={<ChannelFeedPage type="vip" />} />
        <Route path="signals/:id" element={<SignalDetailPage />} />
        <Route path="internal-analysis" element={<ChannelFeedPage type="analysis" />} />
        <Route path="economic-calendar" element={<EconomicCalendarPage />} />
        <Route path="broker-connection" element={<BrokerConnectionPage />} />
        <Route path="signals/create" element={<RoleGuard capability="can_submit_signals"><SubmitSignalPage /></RoleGuard>} />
        <Route path="my-signals" element={<RoleGuard capability="can_submit_signals"><MySignalsPage /></RoleGuard>} />
        <Route path="admin/signals/pending" element={<RoleGuard capability="can_review_signals"><PendingSignalsPage /></RoleGuard>} />
        <Route path="articles" element={<ArticlesPage />} />
        <Route path="articles/:slug" element={<ArticleDetailPage />} />
        <Route path="admin/articles" element={<RoleGuard capability="can_manage_content"><ArticleManagementPage /></RoleGuard>} />
        <Route path="admin/article-categories" element={<RoleGuard capability="can_manage_content"><ArticleCategoryManagementPage /></RoleGuard>} />
        <Route path="videos" element={<VideosPage />} />
        <Route path="videos/:slug" element={<VideoDetailPage />} />
        <Route path="admin/videos" element={<RoleGuard capability="can_manage_content"><VideoManagementPage /></RoleGuard>} />
        <Route path="admin/video-categories" element={<RoleGuard capability="can_manage_content"><VideoCategoryManagementPage /></RoleGuard>} />
        <Route path="brokers" element={<BrokersPage />} />
        <Route path="brokers/:slug" element={<BrokerDetailPage />} />
        <Route path="admin/brokers" element={<RoleGuard capability="can_manage_content"><BrokerManagementPage /></RoleGuard>} />
        <Route path="chat" element={<SocialFeedPage />} />
        <Route path="chat/saved" element={<SavedPostsPage />} />
        <Route path="chat/rooms" element={<ChatPage />} />
        <Route path="chat/support" element={<SupportLauncherPage />} />
        <Route path="chat/:slug" element={<ChatRoomPage />} />
        <Route path="admin/chat" element={<RoleGuard capability="can_manage_content"><ChatManagementPage /></RoleGuard>} />
        <Route path="live" element={<LivePage />} />
        <Route path="live/:slug" element={<LiveDetailPage />} />
        <Route path="admin/live" element={<RoleGuard capability="can_manage_content"><LiveManagementPage /></RoleGuard>} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="notifications/:id" element={<NotificationDetailPage />} />
        <Route path="admin/notifications" element={<RoleGuard capability="can_manage_content"><NotificationManagementPage /></RoleGuard>} />
        <Route path="admin/users" element={<RoleGuard capability="can_manage_users"><UserManagementPage /></RoleGuard>} />
        <Route path="admin/upgrade-requests" element={<RoleGuard capability="can_manage_users"><UpgradeManagementPage /></RoleGuard>} />
        <Route path="admin/roles" element={<RoleGuard capability="can_manage_roles"><RolesManagementPage /></RoleGuard>} />
        <Route path="admin/badges" element={<RoleGuard capability="can_manage_users"><BadgeManagementPage /></RoleGuard>} />
        <Route path="admin/academy" element={<RoleGuard capability="can_teach_academy"><AcademyManagementPage /></RoleGuard>} />
        <Route path="admin/academy/:slug/sessions" element={<RoleGuard capability="can_teach_academy"><AcademySessionsPage /></RoleGuard>} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <PwaUpdater />
  </>
}
