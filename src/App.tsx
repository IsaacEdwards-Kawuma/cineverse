import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CatalogProvider } from './context/CatalogContext'
import { MyListProvider } from './context/MyListContext'
import { NotificationsProvider } from './context/NotificationsContext'
import { PlaybackProvider } from './context/PlaybackContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { VideoPlayer } from './components/VideoPlayer'
import { Home } from './pages/Home'
import { TitleDetail } from './pages/TitleDetail'
import { Profile } from './pages/Profile'
import { MyList } from './pages/MyList'
import { AdminLayout } from './components/AdminLayout'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { AdminCatalog } from './pages/admin/AdminCatalog'
import { AdminAnalytics } from './pages/admin/AdminAnalytics'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { Search } from './pages/Search'
import { Notifications } from './pages/Notifications'
import { AdminRoute } from './components/AdminRoute'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CatalogProvider>
          <NotificationsProvider>
            <MyListProvider>
              <PlaybackProvider>
                <VideoPlayer />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/title/:id" element={<TitleDetail />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/mylist" element={<MyList />} />
                  <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="catalog" element={<AdminCatalog />} />
                    <Route path="analytics" element={<AdminAnalytics />} />
                  </Route>
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </PlaybackProvider>
            </MyListProvider>
          </NotificationsProvider>
        </CatalogProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
