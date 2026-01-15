import { useState } from 'react'
import InputPrompt from './components/InputPrompt'
import CardUser from './components/CardUser'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import DropdownMenuModel from './components/DropdownMenuModel'
import CardBot from './components/CardBot'

function ChatPage() {
    const [history, setHistory] = useState<string>("1")
    const [role, setRole] = useState<string>("user")

    return (
        <div className="w-full">
            <header className="sticky top-0 z-10 h-16 flex items-center bg-background border-b">
                <div className="flex items-center gap-2 px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <DropdownMenuModel />
                </div>
            </header>

            <main className="px-4 py-6">
                <div className="mx-auto w-full max-w-4xl">

                    {!history && (
                        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                            <h1 className="text-4xl">Ready when you are.</h1>
                            <p className="text-muted-foreground">
                                Start anytime — we’re here to help.
                            </p>
                            <InputPrompt />
                        </div>
                    )}

                    {history && (
                        <>
                            <div className="flex flex-col w-full items-end">
                                {Array.from({ length: 1 }).map((_, i) => (
                                    <CardUser key={i} />
                                ))}
                            </div>
                            <div className="flex flex-col w-full items-start">
                                {Array.from({ length: 1 }).map((_, i) => (
                                    <CardBot key={i} />
                                ))}
                            </div>
                            <div className="fixed bottom-0 rounded-t-xl w-full md:max-w-4xl pb-4 bg-background">
                                <InputPrompt />
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}

export default ChatPage