import { Spinner } from '@/components/ui/spinner'

function CardBot() {
    return (
        <div className="flex items-center gap-2">
            <Spinner className="size-5 animate-spin" />

            <span className="text-md text-muted-foreground animate-thinking">
                Thinking...
            </span>
        </div>
    )
}

export default CardBot