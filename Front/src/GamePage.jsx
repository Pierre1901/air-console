import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io(`http://${window.location.hostname}:3000`);

export default function GamePage() {
    const { code } = useParams();
    const navigate = useNavigate();

    const games = [
        { name: "Morpion", route: "tictactoe" },
        { name: "Jeu 2", route: "game2" },
        { name: "Jeu 3", route: "game3" }
    ];

    const [selected, setSelected] = useState(0);
    const [currentGame, setCurrentGame] = useState(null);

    useEffect(() => {
        socket.emit("view-session", { code });

        const handler = ({ action }) => {
            if (!currentGame) { // uniquement si on est dans le menu
                if (action === "down" || action === "right") setSelected(prev => (prev + 1) % games.length);
                if (action === "up" || action === "left") setSelected(prev => (prev - 1 + games.length) % games.length);
                if (action === "enter") setCurrentGame(games[selected].route);
            }
        };

        socket.on("controller-action", handler);
        return () => socket.off("controller-action", handler);
    }, [code, selected, currentGame]);

    if (currentGame) {
        return (
            <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
                <h1 className="text-4xl font-bold mb-4">{games[selected].name}</h1>
                <p className="mb-6">Le jeu est lancé...</p>
                <button
                    className="bg-green-600 hover:bg-purple-600 px-6 py-2 rounded font-bold"
                    onClick={() => setCurrentGame(null)}
                >
                    Retour au menu
                </button>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 text-white min-h-screen flex flex-col">
            <header className="bg-gradient-to-r from-pink-600 to-purple-700 p-6 text-center">
                <h1 className="text-4xl font-bold mb-2">MyAirConsole</h1>
                <p className="text-gray-200">Choisis un jeu</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 flex-1">
                {games.map((game, i) => (
                    <div
                        key={i}
                        onClick={() => setCurrentGame(game.route)}
                        className={`
                            cursor-pointer rounded-xl shadow-lg p-4 transition-transform
                            ${selected === i ? "border-4 border-pink-500 scale-105" : "border border-gray-700"}
                        `}
                    >
                        <img
                            src={`https://placehold.co/300x180?text=${game.name}`}
                            className="rounded-lg mb-4"
                            alt={game.name}
                        />
                        <h2 className="text-xl font-semibold mb-2">{game.name}</h2>
                        <p className="text-gray-400">???</p>
                    </div>
                ))}
            </div>

            <footer className="bg-gray-800 text-center p-4 text-gray-400">
                MyAirConsole
            </footer>
        </div>
    );
}



