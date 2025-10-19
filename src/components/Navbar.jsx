import { useState } from "react"
import { HiX, HiMenu } from "react-icons/hi"
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"
import { fadeIn } from "../utils/motion";
import Logo from "../components/Logo"

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [activeLink, setActiveLink] = useState('#home')
    const navigate = useNavigate();

    const navLinks = [
        { href: "#home", label: "Home" },
        { href: "#gameDescription", label: "Game Description" },
        // { href: "#gallery", label: "Gallery" },
        { href: "#features", label: "Features" },
        { href: "#howToPlay", label: "How to Play" },
        { href: "#reviews", label: "Reviews" }
    ]

    return (
        <motion.nav
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="fixed top-0 left-0 right-0 bg-[#21074B]/80 backdrop--sm z-50 border-b border-[#21074B] shadow-sm">
            <div className="w-full container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 md:h-20 h-16">
                {/* Logo */}
                <Logo onClick={() => {
                    navigate("/")
                    setActiveLink("#home")
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }} />

                {/* Mobile menu button */}
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 cursor-pointer">
                    {
                        isMenuOpen ? <HiX className="size-6 text-[#F140BA]" /> : <HiMenu className="size-6 text-[#F140BA]" />
                    }
                </button>

                {/* Nav items */}
                <div className="hidden md:flex items-center gap-10">
                    {
                        navLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                onClick={() => setActiveLink(link.href)}
                                className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F140BA] after:transition-all 
                                ${activeLink === link.href ? "text-[#3BFDFC] font-black text-lg after:w-full" : "text-[#3BFDFC]/60 hover:text-[#3BFDFC]/80"}`}>
                                {link.label}
                            </a>
                        ))
                    }
                </div>

                {/* Play now button */}
                <button
                    onClick={() => navigate("/game")}
                    className="hidden md:block bg-[#F140BA] cursor-pointer text-white px-6 py-2.5 rounded-lg hover:bg-[#F140BA]/90 text-sm font-medium transition-all hover:shadow-lg hover:shadow-[#F140BA]/50"
                >
                    Play Now
                </button>

            </div>

            {/* Moblie menu items */}
            {
                isMenuOpen && (
                    <div className="md:hidden bg-[#21074B]/80 border-t border-[#21074B] py-4">
                        <div className="container mx-auto px-4 space-y-3">
                            {navLinks.map((link, index) => (
                                <a
                                    key={index}
                                    onClick={() => {
                                        setActiveLink(link.href);
                                        setIsMenuOpen(false);
                                    }}
                                    className={`block text-sm font-medium py-2 ${activeLink === link.href ? "text-[#3BFDFC] font-black text-lg" : "text-[#ffffff]/80 hover:text-[#3BFDFC]/60"}`}
                                    href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                            <button
                                onClick={() => navigate("/game")}
                                className="w-full bg-[#F140BA] cursor-pointer text-white px-6 py-2.5 rounded-lg hover:bg-[#F140BA]/90 text-sm font-medium transition-all hover:shadow-lg hover:shadow-[#F140BA]/50"
                            >
                                Play Now
                            </button>

                        </div>
                    </div>
                )
            }
        </motion.nav >
    )
}

export default Navbar       