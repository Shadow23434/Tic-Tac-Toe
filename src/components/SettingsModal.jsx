import Title from "./Title";
import { IoMdRefresh } from "react-icons/io";
import { IoMdHome } from "react-icons/io";
import { MdOutlinePlayArrow } from "react-icons/md";

export default function SettingsModal({ isOpen, onClose, onResume, onRestart, onHome }) {
    if (!isOpen) return null;
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
                backgroundColor: "rgba(6, 3, 11, 0.8)",
                backdropFilter: "blur(10px)"
            }}
        >
            <div className="relative bg-neonPurple p-6 rounded-2xl shadow-2xl border-2 border-pink-500 text-center w-80">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-125 hover:font-bold"
                    style={{ color: "#ffffff" }}
                >
                    ✕
                </button>

                {/* Tilte */}
                <div className="mb-6">
                    <Title textSize="text-2xl">Settings</Title>
                </div>

                {/* Icon Buttons */}
                <div className="flex justify-around text-white text-4xl">
                    {/* Resume */}
                    <button
                        className="hover:text-pink-400 transition-transform transform hover:scale-110 cursor-pointer"
                        onClick={onResume}
                        title="Resume"
                    >
                        <MdOutlinePlayArrow />
                    </button>

                    {/* Restart */}
                    <button
                        className="hover:text-pink-400 transition-transform transform hover:scale-110 cursor-pointer"
                        onClick={onRestart}
                        title="Restart"
                    >
                        <IoMdRefresh />
                    </button>

                    {/* Home */}
                    <button
                        className="hover:text-pink-400 transition-transform transform hover:scale-110 cursor-pointer"
                        onClick={onHome}
                        title="Home"
                    >
                        <IoMdHome />
                    </button>
                </div>
            </div>
        </div >
    );
}