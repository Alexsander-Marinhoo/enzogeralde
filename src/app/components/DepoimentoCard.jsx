import { Star } from "lucide-react"
export default function DepoimentoCard({ data }) {
    return (
        <div className="card-hover text-left bg-card-bg-alt rounded-xl p-5 md:p-7 lg:p-8 border border-cotton/5 relative">
            <span className="absolute top-4 right-5 text-theme/15 text-5xl md:text-6xl font-heading select-none" aria-hidden="true">&ldquo;</span>
            <div className="flex gap-0.5 mb-4 md:mb-5">
                {Array(data.stars).fill(0).map((_, index) => (
                <Star key={index} fill="#E0AC02" color="#E0AC02" width={18} height={18} className="md:w-5 md:h-5" />
                ))}
            </div>
            <p className="italic text-muted text-sm md:text-base lg:text-lg leading-relaxed mb-4">{data.text}</p>
            <h4 className="text-theme font-semibold text-sm md:text-base lg:text-lg">— {data.name_person}</h4>
        </div>
    )
}