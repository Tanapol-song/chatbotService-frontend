import { SignupForm } from "@/components/signup-form"

function RegisterPage() {
    return (
        <div className="flex h-full w-full items-center justify-center overflow-auto">
            <div className="w-full max-w-md">
                <SignupForm />
            </div>
        </div>
    )
}

export default RegisterPage