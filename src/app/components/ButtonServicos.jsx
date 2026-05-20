import Link from "next/link"
import { ArrowRight } from "lucide-react" 
export default function ButtonServicos(){
    return(
        <Link
            className="w-fit flex items-center justify-center gap-2 bg-transparent font-bold rounded-xl py-2.5 px-6 text-sm text-cotton border border-muted-dark hover:border-theme hover:text-theme transition-all duration-300 md:py-3.5 md:px-10 md:text-base lg:text-lg"
            href="/#servicos"
        >
            Ver Todos os Serviços
            <ArrowRight width={16} height={16} />
        </Link>
    )
}