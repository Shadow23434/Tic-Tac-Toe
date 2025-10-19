const Logo = ({ onClick }) => {
    return (
        <div
            onClick={onClick}
            className="fex items-center gap-1 cursor-pointer">
            <span
                className="font-bold select-none inline-flex items-center justify-center h-4 w-4 leading-none opacity-75 hover:opacity-100 transition-opacity"
                style={{
                    fontSize: `calc(2.5vmin + 0.5rem)`,
                    color: "#3BFDFC",
                    textShadow: "0 0 5px #3BFDFC, 0 0 10px #3BFDFC",
                    lineHeight: 1,
                    transform: "translateY(-2%)",
                }}
            >
                ✕
            </span>

            <span
                className="font-bold select-none inline-flex items-center justify-center w-4 h-4 leading-none opacity-100 hover:opacity-75 transition-opacity"
                style={{
                    fontSize: `calc(2.5vmin + 0.5rem)`,
                    color: "#FF6B9D",
                    textShadow: "0 0 5px #FF6B9D, 0 0 10px #FF6B9D",
                    lineHeight: 1,
                    transform: "translateY(-1%)",
                }}
            >
                ○
            </span>
            <span
                className="font-bold select-none inline-flex items-center justify-center h-4 w-4 leading-none opacity-75 hover:opacity-100 transition-opacity"
                style={{
                    fontSize: `calc(2.5vmin + 0.5rem)`,
                    color: "#3BFDFC",
                    textShadow: "0 0 5px #3BFDFC, 0 0 10px #3BFDFC",
                    lineHeight: 1,
                    transform: "translateY(-2%)",
                }}
            >
                ✕
            </span>

            <span
                className="font-bold select-none inline-flex items-center justify-center w-4 h-4 leading-none opacity-100 hover:opacity-75 transition-opacity"
                style={{
                    fontSize: `calc(2.5vmin + 0.5rem)`,
                    color: "#FF6B9D",
                    textShadow: "0 0 5px #FF6B9D, 0 0 10px #FF6B9D",
                    lineHeight: 1,
                    transform: "translateY(-1%)",
                }}
            >
                ○
            </span>
        </div>
    )
}

export default Logo