import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

// const BACK_URL =
//     window.location.hostname === "localhost"
//         ? "http://localhost:3000"
//         : "http://marouette.fun:3000";

const BACK_URL = `http://${window.location.hostname}:3000`;


const socket = io(BACK_URL);

export default function Hub() {
    const [players, setPlayers] = useState([]);

    useEffect(() => {
        socket.on("players", (data) => {
            setPlayers(data);
        });
        return () => socket.off("players");
    }, []);

    return (
        <div className="bg-gray-900 text-white min-h-screen p-6">
            <h2 className="text-2xl mb-4">👥 Joueurs connectés</h2>
            <ul>
                {players.map((p) => (
                    <li key={p.id} className="mb-2">
                        <span className="font-bold">{p.id}</span> → Dernier input:{" "}
                        {p.lastInput ? JSON.stringify(p.lastInput) : "Aucun"}
                    </li>
                ))}
            </ul>
        </div>
    );
}
