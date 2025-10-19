export default function ResultModal({
    isOpen,
    winner,
    isDraw = false,
    onHome,
    onRestart,
    onClose,
}) {
    if (!isOpen) return null;

    const getModalContent = () => {
        if (isDraw) {
            return {
                title: "Draw!",
                message: "The game ended in a draw.",
                bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                glowColor: "#667eea"
            };
        } else {
            const isXWinner = winner === "X";
            return {
                title: `${winner} Wins!`,
                message: `Congratulations, ${isXWinner ? "X" : "O"} is the winner!`,
                bgGradient: isXWinner
                    ? "linear-gradient(135deg, #3BFDFC 0%, #0093E9 100%)"
                    : "linear-gradient(135deg, #FF6B9D 0%, #FF8E9B 100%)",
                glowColor: isXWinner ? "#3BFDFC" : "#FF6B9D"
            };
        }
    };

    const { title, message, bgGradient, glowColor } = getModalContent();

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
                backgroundColor: "rgba(6, 3, 11, 0.8)",
                backdropFilter: "blur(10px)"
            }}
        >
            {/* Modal Container */}
            <div
                className="relative rounded-2xl p-8 max-w-md w-full mx-4 text-center"
                style={{
                    background: `${bgGradient}, rgba(0,0,0,0.3)`,
                    backgroundBlendMode: "overlay",
                    boxShadow: `
            0 0 10px ${glowColor}30,
            0 0 20px ${glowColor}20,
            inset 0 0 10px rgba(255, 255, 255, 0.05)
        `,
                    border: `1px solid ${glowColor}40`,
                    animation: "modalSlideIn 0.3s ease-out"
                }}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-125 hover:font-bold"
                    style={{ color: "#ffffff" }}
                >
                    ✕
                </button>

                {/* Title */}
                <h1
                    className="text-4xl font-bold mb-4"
                    style={{
                        color: "#ffffff",
                        textShadow: `0 0 2px ${glowColor}, 0 0 4px ${glowColor}`,
                        animation: "titlePulse 2s ease-in-out infinite",
                        userSelect: "none"
                    }}
                >
                    {title}
                </h1>

                {/* Message */}
                <p
                    className="text-lg mb-8"
                    style={{
                        color: "#ffffff",
                        opacity: 0.9
                    }}
                >
                    {message}
                </p>

                {/* Buttons */}
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={onHome}
                        className="px-4 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                        style={{
                            background: "rgba(255, 255, 255, 0.2)",
                            color: "#ffffff",
                            border: "2px solid rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(10px)",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)"
                        }}
                    >
                        Home
                    </button>

                    <button
                        onClick={onRestart}
                        className="px-4 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                        style={{
                            background: "rgba(255, 255, 255, 0.2)",
                            color: "#ffffff",
                            border: "2px solid rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(10px)",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)"
                        }}
                    >
                        Play Again
                    </button>

                    <button
                        onClick={onClose}
                        className="px-4 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                        style={{
                            background: "rgba(0, 0, 0, 0.3)",
                            color: "#ffffff",
                            border: "2px solid rgba(255, 255, 255, 0.2)",
                            backdropFilter: "blur(10px)"
                        }}
                    >
                        View Result
                    </button>
                </div>

                {/* Decorative elements */}
                <div
                    className="absolute -top-2 -left-2 w-6 h-6 rounded-full"
                    style={{
                        background: glowColor,
                        boxShadow: `0 0 20px ${glowColor}`,
                        animation: "float 3s ease-in-out infinite"
                    }}
                />
                <div
                    className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full"
                    style={{
                        background: glowColor,
                        boxShadow: `0 0 15px ${glowColor}`,
                        animation: "float 3s ease-in-out infinite 1.5s"
                    }}
                />
            </div>

            <style jsx>{`
                @keyframes modalSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-50px) scale(0.8);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes titlePulse {
                    0%, 100% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.05);
                    }
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }
            `}</style>
        </div>
    );
}