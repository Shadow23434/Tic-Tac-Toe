import { useState } from "react";
import Board from "../components/Board";
import Button from "../components/Button";
import Turn from "../components/Turn";
import ResultModal from "../components/ResultModal";
import SettingsModal from "../components/SettingsModal";
import { useNavigate } from "react-router-dom";
import { LuSettings } from 'react-icons/lu';
import { IoCaretBackOutline } from 'react-icons/io5';

export default function GameScreen() {
    const [gameKey, setGameKey] = useState(0);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [resultOpen, setResultOpen] = useState(false);
    const [resultOverlay, setResultOverlay] = useState(false);
    const [modalWinner, setModalWinner] = useState(null);
    const [modalDraw, setModalDraw] = useState(false);
    const [turn, setTurn] = useState("X");
    const navigate = useNavigate();

    const handleGameEnd = (winner, isDraw) => {
        if (isDraw) {
            setModalDraw(true);
            setModalWinner(null);
            setResultOpen(true);
        } else if (winner) {
            setModalWinner(winner);
            setModalDraw(false);
            setResultOpen(true);
        }
    };

    const handleReStart = () => {
        setGameKey(prev => prev + 1);
        setTurn("X");
        setResultOpen(false);
        setSettingsOpen(false);
        setModalWinner(null);
        setModalDraw(false);
    };

    return (
        <div className="min-h-screen bg-neonPurple p-4 relative bg-[#0b053b]">
            {/* Header */}
            <div className="flex justify-between items-baseline mx-4">
                {/* Back button */}
                <Button
                    variant="neon"
                    icon={<IoCaretBackOutline />}
                    onClick={() => navigate("/")}
                >
                </Button>

                {/* Turn block */}
                <Turn turn={turn} />

                {/* Settings button */}
                <Button
                    variant="neon"
                    neonBorderColor="#F140BA"
                    icon={<LuSettings />}
                    iconColor="#F140BA"
                    onClick={() => setSettingsOpen(true)}
                ></Button>
            </div>


            <div className="flex gap-6 max-w-7xl mx-auto">
                {/* Main game area */}
                <div className="flex-1 flex justify-center">
                    <Board
                        key={gameKey}
                        onGameEnd={handleGameEnd}
                        turn={turn}
                        setTurn={setTurn}
                    />
                </div>
            </div>

            {resultOverlay && (
                <div
                    className="fixed inset-0 cursor-pointer z-40"
                    style={{
                        backgroundColor: "rgba(6, 3, 11, 0.6)",
                    }}
                    onClick={() => {
                        setResultOpen(true);
                        setResultOverlay(false);
                    }}
                />
            )}

            {/* Decorations */}
            <div className="absolute bottom-20 right-5 w-96 h-96 bg-[#F140BA]/30 rounded-full blur-[200px]" />
            <div className="absolute top-32 left-5 w-96 h-96 bg-[#3BFDFC]/10 rounded-full blur-[200px]" />

            {/* Result modal */}
            <ResultModal
                isOpen={resultOpen}
                winner={modalWinner}
                isDraw={modalDraw}
                onHome={() => { setResultOpen(false); navigate("/"); }}
                onRestart={handleReStart}
                onClose={() => { setResultOpen(false); setResultOverlay(true); }}
            />

            {/* Settings modal */}
            <SettingsModal
                isOpen={settingsOpen}
                onClose={() => { setSettingsOpen(false); }}
                onResume={() => { setSettingsOpen(false); }}
                onRestart={handleReStart}
                onHome={() => { setSettingsOpen(false); navigate("/"); }}
            />
        </div>
    );
}