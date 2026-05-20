import { CornerRightDown } from "lucide-react"
import Link from "next/link"
export default function ButtonAgendamento(){
    return(
        <Link
            className="btn-glow w-fit flex items-center justify-center gap-2 bg-theme hover:bg-theme-dark font-bold rounded-xl py-2.5 px-6 text-sm text-cotton md:py-3.5 md:px-10 md:text-base lg:text-lg transition-colors duration-300"
            href="/agendamento"
        >
            Agendar Horário
            <CornerRightDown width={16} height={16} />
        </Link>
    )
}