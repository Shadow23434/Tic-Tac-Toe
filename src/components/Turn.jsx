import Title from "../components/Title";

export default function Turn({ turn = "X" }) {
    return (
        <div
            className="flex items-center gap-6 px-6 py-2 rounded-2xl"
            style={{
                minWidth: 220,
                justifyContent: "center"
            }}
        >
            {/* Player X */}
            <div
                className={`flex flex-col items-center px-3 py-2 rounded-xl border-2 ${turn === "X"
                    ? "border-[#3BFDFC] shadow-[0_0_16px_#3BFDFC80]"
                    : "border-[#444] opacity-50"
                    }`}
                style={{
                    minWidth: 60,
                    background: turn === "X" ? "#1a0d3d" : "transparent",
                    transition: "all 0.2s"
                }}
            >
                <span
                    style={{
                        fontSize: 32,
                        color: "#3BFDFC",
                        textShadow: "0 0 8px #3BFDFC"
                    }}
                >
                    ✕
                </span>
                <span className="text-xs text-white text-center mt-1 font-bold tracking-widest">
                    PLAYER 1
                </span>
            </div>

            {/* Title */}
            <Title textSize="text-3xl" color="#fff" className="hidden md:block">Play vs AI</Title>

            {/* Player O */}
            <div
                className={`flex flex-col items-center px-3 py-2 rounded-xl border-2 ${turn === "O"
                    ? "border-[#F140BA] shadow-[0_0_16px_#F140BA80]"
                    : "border-[#444] opacity-50"
                    }`}
                style={{
                    minWidth: 60,
                    background: turn === "O" ? "#1a0d3d" : "transparent",
                    transition: "all 0.2s"
                }}
            >
                <span
                    style={{
                        fontSize: 32,
                        color: "#F140BA",
                        textShadow: "0 0 8px #F140BA"
                    }}
                >
                    ○
                </span>
                <span className="text-xs text-white text-center mt-1 font-bold tracking-widest">
                    PLAYER 2
                </span>
            </div>
        </div>
    );
}