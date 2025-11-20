import { useParams } from "react-router-dom";
import { io } from "socket.io-client";

const BACK_URL = `http://${window.location.hostname}:3000`;


const socket = io(BACK_URL);

export default function Controller() {
    const { code: routeCode } = useParams();

    const sendAction = (action) => {
        socket.emit("controller-action", { code: routeCode, action });
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
            <div className="flex flex-col items-center gap-4">
                <button
                    className="bg-gray-700 hover:bg-purple-700 transition-colors duration-200 text-white px-8 py-4 rounded-xl shadow-lg font-bold text-2xl"
                    onClick={() => sendAction("up")}
                >
                    ↑
                </button>

                <div className="flex gap-4 items-center">
                    <button
                        className="bg-gray-700 hover:bg-purple-700 transition-colors duration-200 text-white px-8 py-4 rounded-xl shadow-lg font-bold text-2xl"
                        onClick={() => sendAction("left")}
                    >
                        ←
                    </button>
                    <button
                        className="bg-green-600 hover:bg-purple-800 transition-colors duration-200 text-white w-20 h-20 rounded-full shadow-2xl font-bold text-xl flex items-center justify-center"
                        onClick={() => sendAction("enter")}
                    >
                        OK
                    </button>
                    <button
                        className="bg-gray-700 hover:bg-purple-700 transition-colors duration-200 text-white px-8 py-4 rounded-xl shadow-lg font-bold text-2xl"
                        onClick={() => sendAction("right")}
                    >
                        →
                    </button>
                </div>
                <button
                    className="bg-gray-700 hover:bg-purple-700 transition-colors duration-200 text-white px-8 py-4 rounded-xl shadow-lg font-bold text-2xl"
                    onClick={() => sendAction("down")}
                >
                    ↓
                </button>
            </div>
        </div>
    );
}

