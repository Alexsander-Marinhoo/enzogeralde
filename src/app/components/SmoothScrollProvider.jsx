"use client"
import { useEffect, useRef } from "react"
import Lenis from "lenis"

export default function SmoothScrollProvider({ children }) {
    const lenisRef = useRef(null)

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
        })

        lenisRef.current = lenis

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        // Handle anchor link clicks for smooth scroll
        const handleClick = (e) => {
            const target = e.target.closest("a")
            if (!target) return

            const href = target.getAttribute("href")
            if (!href || !href.includes("#")) return

            const hash = href.split("#")[1]
            if (!hash) return

            const element = document.getElementById(hash)
            if (element) {
                e.preventDefault()
                lenis.scrollTo(element, { offset: -80 })
            }
        }

        document.addEventListener("click", handleClick)

        return () => {
            document.removeEventListener("click", handleClick)
            lenis.destroy()
        }
    }, [])

    return <>{children}</>
}
