import { Route, Routes } from 'react-router-dom'
// import MainLayout from '../layout/MainLayout'
import LoginPage from '../pages/auth/login/LoginPage'
import AutheLayout from '@/layout/auth/AutheLayout'
import MainLayout from '@/layout/MainLayout'
import LandingPage from '@/pages/landing/LandingPage'
import Notfound from '@/pages/notfound/Notfound'
import RegisterPage from '@/pages/auth/register/RegisterPage'
import ChatLayout from '@/layout/chat/ChatLayout'
import ChatPage from '@/pages/chat/ChatPage'

function AppRouters() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<LandingPage />} />
            </Route>
            <Route element={<AutheLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Route>
            <Route element={<ChatLayout />}>
                <Route path="/chat" element={<ChatPage />} />
            </Route>
            <Route path="*" element={<Notfound />} />
        </Routes>
    )
}

export default AppRouters