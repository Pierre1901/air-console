import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const BACK_URL = `http://${window.location.hostname}:3000`;


const socket = io(BACK_URL);

export default function JoinPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const urlCode = searchParams.get("code");
    const [code, setCode] = useState(urlCode || "");
    const [playerName, setPlayerName] = useState("");
    const [joined, setJoined] = useState(false);


    useEffect(() => {
    }, [urlCode]);

    const joinGame = () => {
        if (!code) return alert("Entre un code !");
        if (!playerName) return alert("Entre ton pseudo !");
        socket.emit("join-game", { code, playerName }, (response) => {
            if (response.success) {
                setJoined(true);
            } else {
                alert(response.message || "Impossible de rejoindre la partie");
            }
        });
    };
    return (
        <div className="w-screen h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
            <h1 className="text-3xl font-bold mb-4">Rejoins la partie</h1>
            {urlCode && !joined && (
                <>
                    <p className="mb-2">Code de la partie : <span className="font-bold text-white">{urlCode}</span></p>
                    <input
                        type="text"
                        placeholder="Ton pseudo"
                        className="p-2 rounded text-white mb-4"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                    />
                    <button
                        className="bg-green-600 hover:bg-purple-600 px-4 py-2 rounded font-bold"
                        onClick={joinGame}
                    >
                        Rejoindre
                    </button>
                </>
            )}
            {!urlCode && !joined && (
                <>
                    <input
                        type="text"
                        placeholder="Code de la partie"
                        className="p-2 rounded text-white mb-2"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Ton pseudo"
                        className="p-2 rounded text-white mb-4"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                    />
                    <button
                        className="bg-green-600 hover:bg-purple-600 px-4 py-2 rounded font-bold"
                        onClick={joinGame}
                    >
                        Rejoindre
                    </button>
                </>
            )}
            {joined && (
                <div className="text-lg flex flex-col items-center">
                    <p>
                        Connecté à la partie <span className="font-bold">{code}</span> en tant que{" "}
                        <span className="font-bold">{playerName}</span>
                    </p>

                    <button
                        className="mt-6 bg-green-600 hover:bg-purple-600 px-4 py-2 rounded font-bold"
                        onClick={() => navigate(`/controller/${code}`)}
                    >
                        Revenir à la page
                    </button>
                </div>
            )}
        </div>
    );
}

