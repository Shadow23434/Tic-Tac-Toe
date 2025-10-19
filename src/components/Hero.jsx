import heroImage from "../assets/hero_image.png"
import backgroundImage from "../assets/bg.png";
import Title from "./Title"
import Button from "./Button"
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

const Hero = () => {
    const naviagtion = useNavigate();

    return (
        <section
            id="home"
            className="min-h-screen flex flex-col md:flex-row justify-center items-center px-4 sm:px-6 lg:px-8"
            style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed"
            }}>
            <div className="container mx-auto flex flex-col md:flex-row w-full">
                {/* Left col */}
                <div className="w-full md:w-1/2 space-y-2 flex flex-col items-center justify-center text-center">
                    <motion.div
                        variants={fadeIn("right", 0.2)}
                        initial="hidden"
                        whileInView="show">
                        <Title textSize="text-4xl" shadowColor="#F140BA" className="md:text-5xl lg:text-6xl leading-tight">Tic Tac Toe</Title>
                    </motion.div>

                    <motion.div
                        variants={fadeIn("up", 0.3)}
                        initial="hidden"
                        whileInView="show">
                        <Title textSize="text-3xl" shadowColor="#3BFDFC" className="md:text-4xl lg:text-5xl leading-tight">Play vs AI</Title>
                    </motion.div>

                    <motion.div
                        variants={fadeIn("up", 0.4)}
                        initial="hidden"
                        whileInView="show">
                        <Button onClick={() => naviagtion("/game")} variant="neon" className="mt-4">Play Now</Button>
                    </motion.div>
                </div>

                {/* Right col */}
                <motion.div
                    variants={fadeIn("left", 0.4)}
                    initial="hidden"
                    whileInView="show"
                    className="w-full md:w-1/2 mt-16 md:mt-0 pl-0 md:pl-12 max-w-lg">
                    <div className="relative">
                        <img src={heroImage} alt="hero image" className="rounded-lg relative z-10 hover:scale-[1.02] transition-transform duration-300" />
                    </div>
                </motion.div>
            </div>
        </section >
    )
}

export default Hero