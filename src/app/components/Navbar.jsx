"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import ButtonAgendamento from "./ButtonAgendamento"
import { Menu, X } from "lucide-react"

export default function Navbar({ showButton }) {
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
        { href: "/#home", label: "Home" },
        { href: "/#servicos", label: "Serviços" },
        { href: "/#depoimentos", label: "Depoimentos" },
    ]

    return (
        <nav className="fixed top-0 w-full z-50 bg-[#1B1717]/90 backdrop-blur-md border-b border-cotton/5">
            <div className="section-container flex items-center justify-between py-3 md:py-4">
                {/* Logo */}
                <Link href="/" className="shrink-0">
                    <Image
                        src="/logo.svg"
                        width={210}
                        height={0}
                        alt="logo barbearia"
                        className="md:w-[200px] lg:w-[210px]"
                    />
                </Link>

                {/* Desktop nav links */}
                <div className="hidden md:flex items-center gap-8 lg:gap-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-muted hover:text-cotton transition-colors duration-300 text-sm lg:text-base font-semibold tracking-wide uppercase"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {showButton && <ButtonAgendamento />}
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-cotton p-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X width={28} height={28} /> : <Menu width={28} height={28} />}
                </button>
            </div>

            {/* Mobile dropdown */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="section-container flex flex-col gap-4 pb-5 pt-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-muted hover:text-cotton transition-colors duration-300 text-sm font-semibold tracking-wide uppercase"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    {showButton && <ButtonAgendamento />}
                </div>
            </div>
        </nav>
    )
}