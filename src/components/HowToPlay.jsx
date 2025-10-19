import Title from "../components/Title"
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const HowToPlay = () => {
    return (
        <section
            id="howToPlay"
            className="bg-[#0b053b] w-full" >
            <div className="relative flex flex-col pb-16 justify-center items-center">
                {/* Title */}
                <Title textSize="text-3xl" color="#F140BA" className="mb-12">HOW TO PLAY</Title>

                {/* Content */}
                <motion.div
                    variants={fadeIn("up", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    className="flex flex-wrap gap-10 items-center justify-center w-2/3 mx-auto">
                    <div className="relative border border-[#3BFDFC] rounded-sm w-50 min-h-[100px] px-4 flex items-center">
                        <span className="text-white/90 text-sm mx-auto">
                            Select single-player (against AI smode)
                        </span>
                        {/* Pseudo-element */}
                        <span className="absolute bottom-4 -right-2 h-[4px] w-3 bg-[#0b053b] rotate-90"></span>
                        <span className="absolute -top-3.5 left-4 w-4 h-4 text-[#F140BA] bg-[#0b053b] text-center font-medium text-base"> 1 </span>
                    </div>
                    <div className="relative border border-[#3BFDFC] rounded-sm w-50 min-h-[100px] px-4 flex items-center">
                        <span className="text-white/90 text-sm mx-auto block">
                            Player take turns placing your symbols on a 15x15 grid
                        </span>
                        {/* Pseudo-element */}
                        <span className="absolute bottom-4 -right-2 h-[4px] w-3 bg-[#0b053b] rotate-90"></span>
                        <span className="absolute -top-3.5 left-4 w-4 h-4 text-[#F140BA] bg-[#0b053b] text-center font-medium text-base"> 2 </span>
                    </div>
                    <div className="relative border border-[#3BFDFC] rounded-sm w-50 min-h-[100px] px-4 flex items-center">
                        <span className="text-white/90 text-sm mx-auto block">
                            The goal is to get five of your symbols aligned vertically, horizontally. or diagonally
                        </span>
                        {/* Pseudo-element */}
                        <span className="absolute bottom-4 -right-2 h-[4px] w-3 bg-[#0b053b] rotate-90"></span>
                        <span className="absolute -top-3.5 left-4 w-4 h-4 text-[#F140BA] bg-[#0b053b] text-center font-medium text-base"> 3 </span>
                    </div>
                    <div className="relative border border-[#3BFDFC] rounded-sm w-50 min-h-[100px] px-4 flex items-center">
                        <span className="text-white/90 text-sm mx-auto block">
                            Prevent your opponent from aligning their symbols while working on your strategy
                        </span>
                        {/* Pseudo-element */}
                        <span className="absolute bottom-4 -right-2 h-[4px] w-3 bg-[#0b053b] rotate-90"></span>
                        <span className="absolute -top-3.5 left-4 w-4 h-4 text-[#F140BA] bg-[#0b053b] text-center font-medium text-base"> 4 </span>
                    </div>
                    <div className="relative border border-[#3BFDFC] rounded-sm w-50 min-h-[100px] px-4 flex items-center">
                        <span className="text-white/90 text-sm mx-auto block">
                            The game ends when one player aligns five symbols or the grid fills up leading to a draw
                        </span>
                        {/* Pseudo-element */}
                        <span className="absolute bottom-4 -right-2 h-[4px] w-3 bg-[#0b053b] rotate-90"></span>
                        <span className="absolute -top-3.5 left-4 w-4 h-4 text-[#F140BA] bg-[#0b053b] text-center font-medium text-base"> 5 </span>
                    </div>
                </motion.div>
            </div>
        </section >
    )
}

export default HowToPlay