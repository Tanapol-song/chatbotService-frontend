import { MdOutlineEdit } from "react-icons/md";
import { FiCopy } from "react-icons/fi";
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";

interface Message {
    text: string
}

function CardUser() {
    const prompts: Message = {
        text: "ทำอะไรได้บ้าง"
    }

    const handleCopy = async (text: Message) => {
        try {
            await navigator.clipboard.writeText(text.text);
            toast.success("Copy Successful.");
        } catch (err) {
            toast.error("Copy Faild.");
        }
    };

    return (
        <div className='group flex flex-col w-fit gap-1 hover'>
            <div className='bg-primary-foreground border p-2 rounded-sm w-full max-w-xs md:max-w-xl break-all'>
                ทำอะไรได้บ้าง
            </div>
            <div className='flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300'>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" className='flex items-center justify-center h-8 w-8 cursor-pointer'
                            onClick={() => handleCopy(prompts)}
                        >
                            <FiCopy className='text-base' />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Copy</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" className='flex items-center justify-center h-8 w-8 cursor-pointer'>
                            <MdOutlineEdit className='text-base' />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Edit</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </div>
    )
}

export default CardUser