import { useState } from "react";

export default function Board({ onGameEnd, turn, setTurn }) {
    const size = 15;
    const [board, setBoard] = useState(
        Array(size).fill(null).map(() => Array(size).fill(null))
    );
    const [winningLine, setWinningLine] = useState(null);

    const checkWin = (board, row, col, player) => {
        const directions = [
            [0, 1],
            [1, 0],
            [1, 1],
            [1, -1]
        ];

        for (let [dx, dy] of directions) {
            let count = 1;
            let startRow = row, startCol = col;
            let endRow = row, endCol = col;

            let r = row + dx, c = col + dy;
            while (r >= 0 && r < size && c >= 0 && c < size && board[r][c] === player) {
                count++;
                endRow = r;
                endCol = c;
                r += dx;
                c += dy;
            }

            r = row - dx;
            c = col - dy;
            while (r >= 0 && r < size && c >= 0 && c < size && board[r][c] === player) {
                count++;
                startRow = r;
                startCol = c;
                r -= dx;
                c -= dy;
            }

            if (count >= 5) {
                return { startRow, startCol, endRow, endCol, direction: [dx, dy] };
            }
        }
        return null;
    };

    const checkDraw = (board) => {
        return board.every(row => row.every(cell => cell !== null));
    };

    const handleClick = (row, col) => {
        if (board[row][col] || winningLine) return;

        const newBoard = board.map(r => [...r]);
        newBoard[row][col] = turn;
        setBoard(newBoard);

        const win = checkWin(newBoard, row, col, turn);
        if (win) {
            setWinningLine(win);
            if (onGameEnd) onGameEnd(turn, false);
        } else if (checkDraw(newBoard)) {
            if (onGameEnd) onGameEnd(null, true);
        } else {
            const nextTurn = turn === "X" ? "O" : "X";
            setTurn(nextTurn);
        }
    };

    const getWinningLineStyle = () => {
        if (!winningLine) return { display: "none" };

        const cellSize = 100 / size;
        const startX = (winningLine.startCol + 0.5) * cellSize;
        const startY = (winningLine.startRow + 0.5) * cellSize;
        const endX = (winningLine.endCol + 0.5) * cellSize;
        const endY = (winningLine.endRow + 0.5) * cellSize;

        const length = Math.sqrt((endX - startX) ** 2 + (endY - startY) ** 2);
        const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;

        return {
            position: "absolute",
            left: `${startX}%`,
            top: `${startY}%`,
            width: `${length}%`,
            height: "0.6%",
            backgroundColor: "#FFD700",
            transformOrigin: "0 50%",
            transform: `rotate(${angle}deg)`,
            boxShadow: "0 0 6px #FFD700, 0 0 12px #FFD700, 0 0 20px #FFFF00",
            borderRadius: "0.3vmin",
            zIndex: 20,
            pointerEvents: "none",
        };
    };


    return (
        <div className="flex items-center justify-center w-full h-full p-4">
            <div
                className="relative grid rounded-xl"
                style={{
                    width: "min(75vw, 70vh)",
                    height: "min(75vw, 70vh)",
                    display: "grid",
                    gridTemplateColumns: `repeat(${size}, 1fr)`,
                    backgroundColor: "#1a0d3d",
                    boxShadow: "0 0 10px #9d4edd, 0 0 20px #9d4edd, inset 0 0 6px #2d1B69",
                    border: "2px solid #ffffff",
                    borderRadius: "15px",
                    overflow: "hidden",
                }}
            >
                {/* Grid lines */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage: `
              linear-gradient(to right, #5b42ac 1px, transparent 1px),
              linear-gradient(to bottom, #5b42ac 1px, transparent 1px)
            `,
                        backgroundSize: `${100 / size}% ${100 / size}%`,
                        filter: "drop-shadow(6px 6px 3px #0a1371) drop-shadow(6px 6px 6px #0a1371)",
                    }}
                />

                {board.map((row, i) =>
                    row.map((cell, j) => (
                        <button
                            key={`${i}-${j}`}
                            onClick={() => handleClick(i, j)}
                            className="flex items-center justify-center aspect-square relative z-10 p-0 m-0 appearance-none"
                            style={{
                                backgroundColor: "transparent",
                                padding: 0,
                                border: "none",
                                lineHeight: 1,
                                minWidth: 0,
                                minHeight: 0,
                            }}
                        >
                            {cell === "X" && (
                                <span
                                    className="font-bold select-none inline-flex items-center justify-center w-full h-full leading-none"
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
                            )}
                            {cell === "O" && (
                                <span
                                    className="font-bold select-none inline-flex items-center justify-center w-full h-full leading-none"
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
                            )}
                        </button>
                    ))
                )}

                {/* Win line */}
                <div style={getWinningLineStyle()} />
            </div>
        </div>
    );
}