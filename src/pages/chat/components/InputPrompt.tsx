import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

import { IoArrowUpOutline } from "react-icons/io5";
import { MdOutlineAttachFile } from "react-icons/md";
import { TbWorld } from "react-icons/tb";
import { MdOutlineOpenInNew } from "react-icons/md";
import { IoMicOutline } from "react-icons/io5";


const InputPrompt = () => {
    return (
        <Card className="w-full py-4">
            <CardContent className='flex flex-col gap-2 px-4'>
                <Textarea
                    rows={1}
                    placeholder="Ask anything"
                    className="w-full resize-none text-base leading-relaxed max-h-60 box-border overflow-x-hidden"
                    onInput={(e) => {
                        const el = e.currentTarget
                        const maxHeight = 240

                        el.style.height = "auto"

                        if (el.scrollHeight <= maxHeight) {
                            el.style.height = el.scrollHeight + "px"
                            el.style.overflowY = "hidden"
                        } else {
                            el.style.height = maxHeight + "px"
                            el.style.overflowY = "auto"
                        }
                    }}
                />
                <div className='flex items-center justify-between'>
                    <div className='flex flex-row gap-2'>
                        <Button variant={"outline"} className='h-8 w-8 rounded-full'>
                            <MdOutlineAttachFile />
                        </Button>
                        <Button variant={"outline"} className='h-8 rounded-full'>
                            <MdOutlineOpenInNew />
                            <p className='font-normal text-xs'>New chat</p>
                        </Button>
                        <Button variant={"outline"} className='h-8 rounded-full'>
                            <TbWorld />
                            <p className='font-normal text-xs'>Deep Search</p>
                        </Button>
                    </div>
                    <div className='flex flex-row gap-2'>
                        <Button variant={"outline"} className='h-8 w-8 rounded-full'>
                            <IoMicOutline />
                        </Button>
                        <Button variant={"default"} className='h-8 w-8'>
                            <IoArrowUpOutline />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>

    )
}

export default InputPrompt