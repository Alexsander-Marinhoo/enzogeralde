import Image from "next/image"
import Link from "next/link"
import { Clock } from "lucide-react"

export default function CardServicos({ data }) {
    return (
        <div className="card-hover flex flex-col bg-card-bg rounded-xl overflow-hidden border border-cotton/5">
            <div
                className="w-full h-48 md:h-56 lg:h-64 bg-no-repeat bg-cover bg-center"
                style={{ backgroundImage: `url(${data.img})` }}
            />
            <div className="p-4 md:p-5 lg:p-6 flex flex-col gap-2">
                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-cotton">{data.name}</h3>
                <div className="flex justify-between items-center text-theme font-semibold text-sm md:text-base lg:text-lg">
                    <p>R$ {data.valor}</p>
                    <p className="flex items-center gap-1.5">
                        <Clock width={18} height={18} />
                        {data.duracao}
                    </p>
                </div>
            </div>
        </div>
    )
}