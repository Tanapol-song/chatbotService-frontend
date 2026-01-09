import { ArrowUpRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MdOutlineErrorOutline } from "react-icons/md";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import { useNavigate } from "react-router-dom";

function Notfound() {
    const navigate = useNavigate();
    const handleBackToHome = () => {
        navigate('/login')
    }
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Empty>
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <MdOutlineErrorOutline />
                    </EmptyMedia>
                    <EmptyTitle>404 Not Found.</EmptyTitle>
                    <EmptyDescription>
                        Sorry. we can't find the page you're looking for.
                    </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <div className="flex gap-2">
                        <Button onClick={handleBackToHome}>Back home</Button>
                        <Button variant="outline">Try again</Button>
                    </div>
                </EmptyContent>
                <Button
                    variant="link"
                    asChild
                    className="text-muted-foreground"
                    size="sm"
                >
                    <a href="#">
                        Learn More <ArrowUpRightIcon />
                    </a>
                </Button>
            </Empty>
        </div>
    )
}

export default Notfound