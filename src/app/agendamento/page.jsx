import Navbar from "../components/Navbar"
import FormAgendamento from "../components/FormAgendamento"

export default function Agendamento() {
    return (
        <section className="min-h-screen bg-background">
            <Navbar showButton={false} />
            <div className="section-container pt-[15vh] md:pt-[18vh] pb-16 text-center">
                <p className="text-theme font-semibold text-sm md:text-lg lg:text-xl tracking-[0.25em] uppercase mb-3">Pronto para Transformar seu Visual?</p>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl text-cotton mb-3">Agende Seu Horário Agora</h1>
                <p className="text-muted font-medium text-sm md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
                    Escolha o melhor horário para você. Agendamento rápido e sem complicações.
                </p>
                <FormAgendamento />
            </div>
        </section>
    )
}