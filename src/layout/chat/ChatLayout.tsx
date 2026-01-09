import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from '@/pages/chat/components/AppSidebar'
import { Outlet } from 'react-router-dom'

function ChatLayout() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className='flex p-2 h-screen w-screen'>
                <SidebarTrigger />
                <Outlet />
            </main>
        </SidebarProvider>
    )
}

export default ChatLayout

