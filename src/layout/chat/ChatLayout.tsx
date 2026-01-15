import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { Outlet } from 'react-router-dom'

function ChatLayout() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="flex h-screen flex-col overflow-auto">
                <Outlet />
            </SidebarInset>
        </SidebarProvider>
    )
}

export default ChatLayout