"use client"
import { useState, useEffect } from "react";
import { CornerRightDown, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { createClient } from "@/app/utils/supabase/client"

const HORARIOS_SEMANA = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
const HORARIOS_SABADO = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];

export default function FormAgendamento() {
    const [minDate, setMinDate] = useState('');
    const [dia, setDia] = useState('');
    const [horario, setHorario] = useState('');
    const [horariosDisponiveis, setHorariosDisponiveis] = useState([]);
    const [bookedHours, setBookedHours] = useState([]);
    const [loadingHours, setLoadingHours] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [appointmentDetails, setAppointmentDetails] = useState(null);

    useEffect(() => {
        const hoje = new Date().toISOString().split('T')[0];
        setMinDate(hoje);
    }, [])

    useEffect(() => {
        if (!dia) {
            setHorariosDisponiveis([]);
            setBookedHours([]);
            setHorario('');
            return;
        }

        const selectedDate = new Date(dia + 'T00:00:00');
        const dayOfWeek = selectedDate.getDay();

        if (dayOfWeek === 0) {
            setError('Não funcionamos aos domingos. Por favor, escolha outro dia para o seu corte.');
            setDia('');
            setHorariosDisponiveis([]);
            setHorario('');
            return;
        }

        // Se a data for válida, limpa erros antigos de data
        if (error && error.includes('domingos')) {
            setError('');
        }

        // Determina a lista base de horários
        const baseHours = dayOfWeek === 6 ? HORARIOS_SABADO : HORARIOS_SEMANA;
        setHorariosDisponiveis(baseHours);
        setHorario(''); // Reseta o horário selecionado ao mudar o dia

        // Busca horários já agendados
        const fetchBooked = async () => {
            setLoadingHours(true);
            try {
                const supabase = createClient();
                const { data, error: selectError } = await supabase
                    .from('disponibilidade')
                    .select('horario')
                    .eq('dia', dia);

                if (selectError) throw selectError;

                const booked = data ? data.map(item => item.horario) : [];
                setBookedHours(booked);
            } catch (err) {
                console.error('Erro ao consultar disponibilidade:', err);
                // Não bloqueamos em caso de erro de conexão, mas registramos no console
            } finally {
                setLoadingHours(false);
            }
        };

        fetchBooked();
    }, [dia]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);

        const formData = new FormData(e.currentTarget);
        const nome = formData.get('nome');
        const whatsapp = formData.get('whatsapp');
        const servico = formData.get('servico');

        try {
            const supabase = createClient();
            const { error: insertError } = await supabase
                .from('agendamentos')
                .insert([{ nome, whatsapp, servico, dia, horario }]);

            if (insertError) throw insertError;

            setAppointmentDetails({ nome, whatsapp, servico, dia, horario });
            setSuccess(true);
            setDia('');
            setHorario('');
            e.target.reset();
        } catch (err) {
            console.error(err);
            setError(err.message || 'Ocorreu um erro ao realizar seu agendamento. Por favor, tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "w-full bg-[#1B1717] border border-cotton/10 focus:border-theme rounded-lg py-3 md:py-4 px-5 text-cotton placeholder-muted-dark outline-none transition-colors duration-300 text-sm md:text-base"
    const selectClass = "w-full bg-[#1B1717] border border-cotton/10 focus:border-theme rounded-lg py-3 md:py-4 px-5 text-cotton outline-none transition-colors duration-300 text-sm md:text-base"

    if (success && appointmentDetails) {
        return (
            <div className="max-w-xl mx-auto my-8 md:my-12 p-6 md:p-8 bg-card-bg/60 border border-theme/30 rounded-2xl glow-theme text-center animate-fade-in-up backdrop-blur-md">
                <div className="flex justify-center mb-6">
                    <CheckCircle2 className="text-theme w-16 h-16 animate-bounce" />
                </div>
                <h2 className="font-heading text-2xl md:text-3xl text-cotton mb-3">Agendamento Realizado!</h2>
                <p className="text-muted text-sm md:text-base mb-6">
                    Olá, <strong className="text-cotton font-semibold">{appointmentDetails.nome}</strong>! Seu horário foi reservado com sucesso em nossa agenda.
                </p>

                {/* Detalhes com visual premium tipo ticket */}
                <div className="bg-[#1B1717]/80 border border-cotton/10 rounded-xl p-5 mb-8 text-left flex flex-col gap-3">
                    <div className="flex justify-between border-b border-cotton/5 pb-2">
                        <span className="text-xs text-muted uppercase tracking-wider">Serviço</span>
                        <span className="text-sm font-bold text-cotton">{appointmentDetails.servico}</span>
                    </div>
                    <div className="flex justify-between border-b border-cotton/5 pb-2">
                        <span className="text-xs text-muted uppercase tracking-wider">Data</span>
                        <span className="text-sm font-bold text-cotton">
                            {new Date(appointmentDetails.dia + 'T00:00:00').toLocaleDateString('pt-BR', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                        </span>
                    </div>
                    <div className="flex justify-between border-b border-cotton/5 pb-2">
                        <span className="text-xs text-muted uppercase tracking-wider">Horário</span>
                        <span className="text-sm font-bold text-theme">{appointmentDetails.horario}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-xs text-muted uppercase tracking-wider">WhatsApp</span>
                        <span className="text-sm font-semibold text-cotton">{appointmentDetails.whatsapp}</span>
                    </div>
                </div>

                <button
                    onClick={() => {
                        setSuccess(false);
                        setAppointmentDetails(null);
                    }}
                    className="btn-glow bg-theme hover:bg-theme-dark text-cotton font-bold py-3 px-8 rounded-lg text-sm transition-colors duration-300 w-full"
                >
                    Fazer Outro Agendamento
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 md:gap-7 py-8 md:py-12 max-w-3xl mx-auto">
            {error && (
                <div className="flex items-center gap-3 bg-theme/10 border border-theme/30 text-cotton p-4 rounded-lg text-sm animate-fade-in-up">
                    <XCircle className="text-theme shrink-0" width={20} height={20} />
                    <p>{error}</p>
                </div>
            )}

            {/* Nome + WhatsApp — 2 colunas no desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
                <div className="flex flex-col items-start gap-1.5">
                    <label className="text-xs md:text-sm text-muted font-semibold tracking-wide uppercase">Nome *</label>
                    <input
                        type="text"
                        name="nome"
                        required
                        className={inputClass}
                        placeholder="Digite seu Nome"
                    />
                </div>
                <div className="flex flex-col items-start gap-1.5">
                    <label className="text-xs md:text-sm text-muted font-semibold tracking-wide uppercase">WhatsApp *</label>
                    <input
                        type="text"
                        name="whatsapp"
                        required
                        className={inputClass}
                        placeholder="Digite seu WhatsApp"
                    />
                </div>
            </div>

            {/* Serviço — largura total */}
            <div className="flex flex-col items-start gap-1.5">
                <label className="text-xs md:text-sm text-muted font-semibold tracking-wide uppercase">Serviços *</label>
                <select name="servico" required className={selectClass}>
                    <option value="">Escolha o(s) serviço(s)</option>
                    <option value="Corte">Corte</option>
                    <option value="Barba">Barba</option>
                    <option value="Luzes">Luzes</option>
                </select>
            </div>

            {/* Dia + Horário — 2 colunas no desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
                <div className="flex flex-col items-start gap-1.5">
                    <label className="text-xs md:text-sm text-muted font-semibold tracking-wide uppercase">Dia *</label>
                    <input
                        min={minDate}
                        type="date"
                        name="dia"
                        required
                        className={inputClass}
                        style={{ colorScheme: 'dark' }}
                        value={dia}
                        onChange={(e) => setDia(e.target.value)}
                    />
                </div>
                <div className="flex flex-col items-start gap-1.5">
                    <label className="text-xs md:text-sm text-muted font-semibold tracking-wide uppercase">Horário *</label>
                    <select
                        name="horario"
                        required
                        className={selectClass}
                        value={horario}
                        onChange={(e) => setHorario(e.target.value)}
                        disabled={!dia || loadingHours}
                    >
                        {!dia ? (
                            <option value="">Selecione um dia primeiro</option>
                        ) : loadingHours ? (
                            <option value="">Carregando horários disponíveis...</option>
                        ) : (
                            <>
                                <option value="">Escolha um Horário</option>
                                {horariosDisponiveis.map((h) => {
                                    const isBooked = bookedHours.includes(h);
                                    return (
                                        <option
                                            key={h}
                                            value={h}
                                            disabled={isBooked}
                                            className={isBooked ? "text-muted-dark line-through" : ""}
                                        >
                                            {h} {isBooked ? "(Ocupado)" : ""}
                                        </option>
                                    );
                                })}
                            </>
                        )}
                    </select>
                </div>
            </div>

            <button
                className="btn-glow flex justify-center items-center gap-2 bg-theme hover:bg-theme-dark w-full rounded-lg py-4 md:py-5 font-bold text-cotton text-base md:text-lg transition-colors duration-300 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
            >
                {loading ? (
                    <>
                        Processando...
                        <Loader2 className="animate-spin" width={18} height={18} />
                    </>
                ) : (
                    <>
                        Agendar Agora
                        <CornerRightDown width={18} height={18} />
                    </>
                )}
            </button>
        </form>
    )
}