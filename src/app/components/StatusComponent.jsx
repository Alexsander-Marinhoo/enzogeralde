import { Star, Medal, UserStar, Scissors } from 'lucide-react'

export default function StatusComponent() {
    const stats = [
        { icon: UserStar, value: '500+', label: 'Clientes Satisfeitos' },
        { icon: Medal, value: '2+', label: 'Anos de Experiência' },
        { icon: Star, value: '4.9', label: 'Avaliação Média' },
        { icon: Scissors, value: '100+', label: 'Cortes Realizados' },
    ]

    return (
        <div className='section-container grid grid-cols-2 md:grid-cols-4 py-12 md:py-16 lg:py-20 gap-y-10 gap-x-6'>
            {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                    <div key={i} className='flex flex-col items-center gap-3 group'>
                        <div className="p-3 md:p-4 rounded-full bg-theme/10 group-hover:bg-theme/20 transition-colors duration-300">
                            <Icon width={32} height={32} className='text-theme md:w-10 md:h-10' />
                        </div>
                        <h2 className='font-heading text-4xl md:text-5xl lg:text-6xl text-cotton'>{stat.value}</h2>
                        <p className='font-semibold text-muted text-sm md:text-base lg:text-lg text-center'>{stat.label}</p>
                    </div>
                )
            })}
        </div>
    )
}