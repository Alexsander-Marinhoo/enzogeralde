import Image from "next/image"
import Link from "next/link"
import { AtSign, Phone } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-card-bg border-t border-cotton/5">
            <div className="section-container py-12 md:py-16 lg:py-20">
                {/* Top section */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-16">
                    {/* Logo */}
                    <div className="flex flex-col items-center md:items-start gap-3">
                        <Image src="/logo.svg" width={200} height={0} alt="logo do site" className="md:w-[240px]" />
                        <p className="text-muted text-sm md:text-base text-center md:text-left max-w-xs">
                            Sua barbearia premium na Baixada Santista
                        </p>
                    </div>

                    {/* Links grid */}
                    <div className="grid grid-cols-3 gap-8 md:gap-16 lg:gap-20">
                        <div className="flex flex-col gap-2">
                            <h3 className="font-heading text-xl md:text-2xl lg:text-3xl text-cotton mb-1">Navegação</h3>
                            <Link className="text-sm md:text-base text-muted hover:text-theme transition-colors duration-300" href="/">Home</Link>
                            <Link className="text-sm md:text-base text-muted hover:text-theme transition-colors duration-300" href="/#servicos">Serviços</Link>
                            <Link className="text-sm md:text-base text-muted hover:text-theme transition-colors duration-300" href="/#depoimentos">Depoimentos</Link>
                            <Link className="text-sm md:text-base text-muted hover:text-theme transition-colors duration-300" href="/agendamento">Agendamento</Link>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-heading text-xl md:text-2xl lg:text-3xl text-cotton mb-1">Horário</h3>
                            <p className="text-sm md:text-base text-muted">Seg - Sex</p>
                            <p className="text-sm md:text-base text-cotton">9h às 20h</p>
                            <p className="text-sm md:text-base text-muted">Sábado</p>
                            <p className="text-sm md:text-base text-cotton">9h às 18h</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-heading text-xl md:text-2xl lg:text-3xl text-cotton mb-1">Contato</h3>
                            <Link className="text-sm md:text-base text-muted hover:text-theme transition-colors duration-300 flex items-center gap-1.5" href="https://instagram.com/gd.barber7" target="_blank">
                                <AtSign width={14} height={14} />
                                gd.barber7
                            </Link>
                            <Link className="text-sm md:text-base text-muted hover:text-theme transition-colors duration-300 flex items-center gap-1.5" href="https://wa.me/5513981322539" target="_blank">
                                <Phone width={14} height={14} />
                                (13) 98132-2539
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="section-divider my-8 md:my-10"></div>

                {/* Bottom */}
                <p className="text-center text-muted-dark text-sm md:text-base">
                    2026 © <span className="text-theme">Enzo Geralde</span>. Todos os Direitos Reservados
                </p>
            </div>
        </footer>
    )
}