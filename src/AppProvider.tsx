import { ThemeProvider } from "next-themes"
import { BrowserRouter } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <BrowserRouter>
            <ThemeProvider
                attribute="class"
                defaultTheme="dark"
                enableSystem={true}
            >
                <Toaster />
                {children}
            </ThemeProvider>
        </BrowserRouter>
    )
}
