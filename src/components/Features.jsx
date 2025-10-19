import Title from "./Title"
import oSymbol from "../assets/o_symbol.png"
import rewardImage from "../assets/reward_image.png"
import lightImage from "../assets/light_image.png"
import xSymbol from "../assets/x_symbol.png"
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const Features = () => {
    return (
        <section
            id="features"
            className="bg-[#0b053b] w-full" >
            <div className="relative flex flex-col w-full pb-16">
                {/* Title */}
                <Title textSize="text-3xl" color="#F140BA" className="mb-12">FEATURES</Title>

                {/* Content */}
                <motion.div
                    variants={fadeIn("up", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    className="grid grid-cols-2 md:grid-cols-4 gap-12 w-2/3 mx-auto">
                    <div className="relative border border-[#F140BA] rounded-xl h-56 flex flex-col">
                        <div className="flex-1 flex justify-center items-center">
                            <img src={oSymbol} alt="O symbol" className="w-16 h-16 object-contain select-none" />
                        </div>
                        <div className="flex-1 flex flex-col text-center px-2 justify-start">
                            <h2 className="text-white font-bold text-xs mb-1">P2E FUNCTIONALITY</h2>
                            <p className="text-white/80 text-center font-normal text-xs pb-2">
                                Challenge a sophisticated AI for a single-player experience
                            </p>
                        </div>
                        <span className="absolute top-[-2px] right-4 h-[2px] w-4 bg-[#0b053b]"></span>
                    </div>

                    <div className="relative border border-[#F140BA] rounded-xl h-56 flex flex-col">
                        <div className="flex-1 flex justify-center items-center">
                            <img src={rewardImage} alt="O symbol" className="w-16 h-16 object-contain select-none" />
                        </div>
                        <div className="flex-1 flex flex-col text-center px-2 justify-start">
                            <h2 className="text-white font-bold text-xs mb-1">CUSTOMIZABLE THEMES</h2>
                            <p className="text-white/80 text-center font-normal text-xs pb-2">
                                Personalize your game board with a variety of themes and colors to choose from                            </p>
                        </div>
                        <span className="absolute top-[-2px] right-4 h-[2px] w-4 bg-[#0b053b]"></span>
                    </div>

                    <div className="relative border border-[#F140BA] rounded-xl h-56 flex flex-col">
                        <div className="flex-1 flex justify-center items-center">
                            <img src={lightImage} alt="O symbol" className="w-16 h-16 object-contain select-none" />
                        </div>
                        <div className="flex-1 flex flex-col text-center px-2 justify-start">
                            <h2 className="text-white font-bold text-xs mb-1">ADAPTIVE DIFFICULTY LEVELS</h2>
                            <p className="text-white/80 text-center font-normal text-xs pb-2">
                                The game adjusts its difficulty based on your playing history, offering a suitable challenge for both beginners and experienced players
                            </p>
                        </div>
                        <span className="absolute top-[-2px] right-4 h-[2px] w-4 bg-[#0b053b]"></span>
                    </div>

                    <div className="relative border border-[#F140BA] rounded-xl h-56 flex flex-col">
                        <div className="flex-1 flex justify-center items-center">
                            <img src={xSymbol} alt="O symbol" className="w-16 h-16 object-contain select-none" />
                        </div>
                        <div className="flex-1 flex flex-col text-center px-2 justify-start">
                            <h2 className="text-white font-bold text-xs mb-1">STATISTICS TRACKER</h2>
                            <p className="text-white/80 text-center font-normal text-xs pb-2">
                                Keep track of wins, losses, and draws with an in-built statistics feature to monitor your progress over time
                            </p>
                        </div>
                        <span className="absolute top-[-2px] right-4 h-[2px] w-4 bg-[#0b053b]"></span>
                    </div>
                </motion.div>
            </div>
        </section >
    )
}

export default Features