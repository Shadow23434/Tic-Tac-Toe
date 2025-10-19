import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import GameDescription from "../components/GameDescription"
import Features from "../components/Features";
import HowToPlay from "../components/HowToPlay";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <main className="relative min-h-screen overflow-x-hidden bg-[#0b053b]">
            <div className="absolute inset-0 overflow-hidden rounded-lg z-0">
                <div
                    className="absolute bottom-350 -right-195 w-200 h-346 opacity-50 blur-xs  rotate-30"
                    style={{
                        backgroundImage: `
                                linear-gradient(to right, #F140BA 1px, transparent 2px),
                                linear-gradient(to bottom, #F140BA 1px, transparent 2px)
                            `,
                        backgroundSize: "60px 60px",
                    }}
                ></div>
            </div>

            <div className="absolute inset-0 overflow-hidden rounded-lg z-0">
                <div
                    className="absolute bottom-20 -left-195 w-196 h-346 opacity-50 blur-xs  rotate-30"
                    style={{
                        backgroundImage: `
                                linear-gradient(to right, #F140BA 1px, transparent 2px),
                                linear-gradient(to bottom, #F140BA 1px, transparent 2px)
                            `,
                        backgroundSize: "60px 60px",
                    }}
                ></div>
            </div>

            <div className="overflow-hidden">
                <Navbar />
                <Hero />
                <GameDescription />
                <Features />
                <HowToPlay />
                <Reviews />
                <Footer />
            </div>
        </main>
    );
}