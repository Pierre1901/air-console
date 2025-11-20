import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { io } from "socket.io-client";

const BACK_URL = `http://${window.location.hostname}:3000`;


const socket = io(BACK_URL);

export default function Home() {
    const navigate = useNavigate();
    const { code: routeCode } = useParams();
    const [playerName, setPlayerName] = useState("");
    const [connectedPlayers, setConnectedPlayers] = useState([]);
    const code = routeCode;
    useEffect(() => {
        socket.emit("view-session", { code });
        socket.on("update-players", (players) => {
            setConnectedPlayers(players);
        });
        return () => socket.off("update-players");
    }, [code]);
    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
            <h1 className="text-4xl font-bold mb-4">🎮 MyAirConsole ツ</h1>

            <div className="mb-6">
                <p className="text-gray-300 mb-2">Code pour se connecter :</p>
                <div className="text-2xl font-bold bg-gray-800 px-4 py-2 rounded">{code}</div>
            </div>

            <div className="mb-6">
                <p className="text-gray-300 mb-2">Ou scanne le QR :</p>
                <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${window.location.origin}/join?code=${code}`}
                    alt="QR Code"
                />
            </div>

            <div className="mt-6">
                <h2 className="text-xl font-semibold mb-2">Joueurs connectés :</h2>
                <ul>
                    {connectedPlayers.map((p) => (
                        <li key={p.id} className="relative flex justify-center items-center mb-2">
                 <span className="absolute left-0 text-yellow-400 text-xl">
                        {p.isHost && "👑"}
                 </span>
                            <span>{p.playerName}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mt-6">
            <button
                className="bg-green-600 hover:bg-purple-600 px-10 py-2 rounded font-bold"
                onClick={() => navigate(`/gamepage/${code}`)}
            >
                Jouer
            </button>
            </div>
        </div>
    );
}
