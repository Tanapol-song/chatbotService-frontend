import { Outlet } from "react-router-dom"

function AutheLayout() {
    return (
        <div className="h-screen w-screen">
            <Outlet />
        </div>
    )
}

export default AutheLayout