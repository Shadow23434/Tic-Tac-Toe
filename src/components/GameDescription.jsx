import gameDescription from "../assets/game_description_image.png"
import xSymbol from "../assets/x_symbol.png"
import Title from "./Title"
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const GameDescription = () => {
    return (
        <section
            id="gameDescription"
            className="bg-[#0b053b] w-full pt-4">
            <div className="relative flex flex-col w-full">
                {/* Statistics */}
                <div className="hidden md:flex flex-col md:flex-row gap-16 items-center justify-center mb-16">
                    <div className="border-2 border-[#F140BA] px-2.5 py-3 rounded-sm flex-1 max-w-[160px]">
                        <div className="relative border-2 border-[#F140BA] px-8 py-4 rounded-sm text-center">
                            <h2 className="text-[#3BFDFC] font-bold text-sm">20K+</h2>
                            <p className="text-[#3BFDFC] font-normal text-xs">PLAYERS</p>
                            {/* Pseudo-element */}
                            <span className="absolute bottom-[-2px] right-4 h-[2px] w-3 bg-[#0b053b]"></span>
                        </div>
                    </div>

                    <div className="border-2 border-[#F140BA] px-2.5 py-3 rounded-sm flex-1 max-w-[160px]">
                        <div className="relative border-2 border-[#F140BA] px-8 py-4 rounded-sm text-center">
                            <h2 className="text-[#3BFDFC] font-bold text-sm">6+</h2>
                            <p className="text-[#3BFDFC] font-normal text-xs">AGE</p>
                            {/* Pseudo-element */}
                            <span className="absolute bottom-[-2px] right-4 h-[2px] w-3 bg-[#0b053b]"></span>
                        </div>
                    </div>

                    <div className="border-2 border-[#F140BA] px-2.5 py-3 rounded-sm flex-1 max-w-[160px]">
                        <div className="relative border-2 border-[#F140BA] px-8 py-4 rounded-sm text-center">
                            <h2 className="text-[#3BFDFC] font-bold text-sm">4.8</h2>
                            <p className="text-[#3BFDFC] font-normal text-xs">RATING</p>
                            {/* Pseudo-element */}
                            <span className="absolute bottom-[-2px] right-4 h-[2px] w-3 bg-[#0b053b]"></span>
                        </div>
                    </div>
                </div>

                {/* Title */}
                <Title textSize="text-3xl" color="#F140BA" className="mb-12">GAME DESCRIPTION</Title>

                {/* Content */}
                <div className="w-full max-w-3xl mx-auto flex flex-col md:flex-row justify-center items-center px-4 sm:px-6 lg:px-8 pb-16">
                    {/* Left col */}
                    <motion.div
                        variants={fadeIn("right", 0.2)}
                        initial="hidden"
                        whileInView="show"
                        className="w-full md:w-5/6 text-start">
                        <p className="text-white/80">
                            Tic Tac Toe, also known as XOXO or XO, is a classic game reimagined for the digital era. This version brings the timeless two-player competition to your device, allowing you to challenge Al to a strategic duel. With its minimalist design and intuitive interface, this app offers endless hours of fun, testing your foresight and tactics in a simple yet compelling format. Whether you're killing time on a lazy afternoon or looking for a quick brain exercise, Tic Tac Toe stands as a perfect choice
                        </p>
                    </motion.div>
                    {/* Right col */}
                    <motion.div
                        variants={fadeIn("left", 0.2)}
                        initial="hidden"
                        whileInView="show"
                        className="w-full md:w-1/2 mt-16 md:mt-0 pl-0 md:pl-6 max-w-lg">
                        <div className="relative">
                            <img src={gameDescription} alt="hero image" className="rounded-lg relative z-10 hover:scale-[1.02] transition-transform duration-300" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section >
    )
}

export default GameDescription