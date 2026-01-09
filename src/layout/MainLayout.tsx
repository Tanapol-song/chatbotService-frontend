import { Outlet } from 'react-router-dom'

const MainLayout = () => {
    return (
        <div className='h-screen w-screen bg-background'>
            <Outlet />
        </div>
    )
}

export default MainLayout