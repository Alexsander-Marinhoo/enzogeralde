import Navbar from "../components/Navbar";
import ButtonAgendamento from "../components/ButtonAgendamento";
import ButtonServicos from "../components/ButtonServicos";
import StatusComponent from "../components/StatusComponent";


import CardServicos from "../components/CardServicos";
import DepoimentoCard from "../components/DepoimentoCard";
import Footer from "../components/Footer";

import { createClient } from "@/app/utils/supabase/client"

export default async function Home() {

  const supabase = createClient();
  const { data: servicos, error: errorServicos } = await supabase
    .from("servicos")
    .select("*")

  const { data: depoimentos, error: errorDepoimentos } = await supabase
    .from("depoimentos")
    .select("*")

  if (errorServicos) {
    console.error(errorServicos)
  }
  if (errorDepoimentos) {
    console.error(errorDepoimentos)
  }


  return (
    <section>
      <Navbar showButton={true} />

      {/* ===== HERO ===== */}
      <div className="w-full flex flex-col items-center justify-center pt-28 md:pt-32 pb-10 md:pb-16 lg:pb-20 px-5 md:px-20 lg:px-50" id="home">
        {/* Media container — swap bg image for <video> later */}
        <div className="relative w-full  h-[35rem] rounded-2xl overflow-hidden shadow-2xl">
          <div
            className="absolute inset-0 bg-[url(/bghome.png)] bg-no-repeat bg-cover bg-center"
          />
          <div className="absolute inset-0 bg-background/40" />

          {/* Text overlay */}
          <div className="relative z-10 flex flex-col gap-4 md:gap-6 items-center justify-center text-center h-full px-5 py-10">
            <p className="text-theme font-semibold text-xs md:text-base lg:text-lg tracking-[0.25em] uppercase">Atendimento Premium</p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-cotton leading-none">
              Seu Melhor <span className="text-theme">Visual</span>
            </h1>
            <p className="font-medium text-muted text-xs md:text-lg lg:text-xl max-w-2xl leading-relaxed">
              Oferecemos cortes, barbas e serviços de estética de alta performance, a verdadeira referência da região da Baixada Santista
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-5 mt-2">
              <ButtonAgendamento />
              <ButtonServicos />
            </div>
          </div>
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div className="bg-card-bg">
        <StatusComponent />
      </div>

      {/* ===== SERVIÇOS ===== */}
      <div className="bg-card-bg-alt py-16 md:py-24 lg:py-32" id="servicos">
        <div className="section-container text-center">
          <p className="text-theme font-semibold text-sm md:text-lg lg:text-xl tracking-[0.25em] uppercase mb-3">Serviços Exclusivos</p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl text-cotton mb-4">Estilo que define você</h2>
          <p className="text-muted font-medium text-sm md:text-lg lg:text-xl max-w-3xl mx-auto mb-12 md:mb-16 leading-relaxed">
            Mais do que um corte, entregamos uma experiência de cuidado completo com foco no seu bem-estar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {servicos?.map((servico) => (
              <CardServicos key={servico.id} data={servico} />
            ))}
          </div>
        </div>
      </div>

      {/* ===== DEPOIMENTOS ===== */}
      <div className="bg-card-bg py-16 md:py-24 lg:py-32" id="depoimentos">
        <div className="section-container text-center">
          <p className="text-theme font-semibold text-sm md:text-lg lg:text-xl tracking-[0.25em] uppercase mb-3">Depoimentos</p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl text-cotton mb-12 md:mb-16">O Que Nossos Clientes Dizem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {depoimentos?.map((depoimento) => (
              <DepoimentoCard key={depoimento.id} data={depoimento} />
            ))}
          </div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="bg-card-bg-alt py-20 md:py-28 lg:py-36">
        <div className="section-container text-center flex flex-col items-center gap-5 md:gap-6">
          <p className="text-theme font-semibold text-sm md:text-lg lg:text-xl tracking-[0.25em] uppercase">Pronto para Transformar seu Visual?</p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl text-cotton">Agende Seu Horário Agora</h2>
          <p className="text-muted font-medium text-sm md:text-lg lg:text-xl max-w-2xl leading-relaxed">
            Escolha o melhor horário para você. Agendamento rápido e sem complicações.
          </p>
          <div className="mt-3">
            <ButtonAgendamento />
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
