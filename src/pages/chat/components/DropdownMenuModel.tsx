import { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { RiArrowDownSLine } from "react-icons/ri";
type Position = "Auto" | "Instant" | "Thinking"

function DropdownMenuModel() {
    const [model, setModel] = useState<string>("Gemini-2.5-flash")
    const [position, setPosition] = useState<Position>("Auto")

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                    <p >{model} {position !== "Auto" && position}</p>
                    <RiArrowDownSLine />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>{model}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={position} onValueChange={(value) => setPosition(value as Position)}>
                    <DropdownMenuRadioItem value="Auto">
                        <div className="flex flex-col">
                            <h2 >Auto</h2>
                            <p className="text-xs text-muted-foreground">
                                Decides how long to think
                            </p>
                        </div>
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Instant">
                        <div className="flex flex-col">
                            <h2 >Instant</h2>
                            <p className="text-xs text-muted-foreground">
                                Answers right away
                            </p>
                        </div>
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Thinking">
                        <div className='flex flex-col'>
                            <h2 >Thinking</h2>
                            <p className='text-xs text-muted-foreground'>Thinks longer for better answers</p>
                        </div>
                    </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Legacy Models</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem onClick={() => setModel("Gemini-2.5-flash-lite")}>
                                Gemini-2.5-flash-lite
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setModel("Gemini-2.5-flash")}>
                                Gemini-2.5-flash
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setModel("Gemma-3-12b")}>
                                Gemma-3-12b
                            </DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default DropdownMenuModel