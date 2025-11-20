import React from "react";
import { Link } from "react-router-dom";

export default function GamePage() {
    return (
        <div className="bg-gray-900 text-white min-h-screen flex flex-col">
            <header className="bg-gradient-to-r from-pink-600 to-purple-700 p-6 text-center">
                <h1 className="text-4xl font-bold mb-2">MyAirConsole</h1>
                <script src="https://cdn.tailwindcss.com"></script>
                <p className="text-gray-200">
                    Choisis un jeu et joue avec ton téléphone comme manette !
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 flex-1">
                <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition-transform">
                    <img
                        src="https://placehold.co/300x180?text=Jeu+1"
                        className="rounded-lg mb-4"
                        alt="Jeu de course"
                    />
                    <h2 className="text-xl font-semibold mb-2">Morpion</h2>
                    <p className="text-gray-400 mb-4">
                        Affronte ton ami dans un morpion endiablé.
                    </p>
                    <Link
                        to="/tictactoe"
                        className="inline-block px-4 py-2 bg-pink-600 hover:bg-purple-600 rounded-lg font-bold"
                    >
                        ▶️ Jouer
                    </Link>
                </div>
                <div className="bg-gray-800 rounded-xl shadow-lg p-4 hover:scale-105 transition-transform">
                    <img
                        src="https://placehold.co/300x180?text=Jeu+2"
                        className="rounded-lg mb-4"
                        alt="Jeu de combat"
                    />
                    <h2 className="text-xl font-semibold mb-2">...</h2>
                    <p className="text-gray-400 mb-4">
                        ?
                    </p>
                    <Link
                        to="/game2"
                        className="inline-block px-4 py-2 bg-pink-600 hover:bg-purple-600 rounded-lg font-bold"
                    >
                        ▶️ Jouer
                    </Link>
                </div>
                <div className="bg-gray-800 rounded-xl shadow-lg p-4 hover:scale-105 transition-transform">
                    <img
                        src="https://placehold.co/300x180?text=Jeu+3"
                        className="rounded-lg mb-4"
                        alt="Puzzle"
                    />
                    <h2 className="text-xl font-semibold mb-2">...</h2>
                    <p className="text-gray-400 mb-4">
                        ?
                    </p>
                    <Link
                        to="/game3"
                        className="inline-block px-4 py-2 bg-pink-600 hover:bg-purple-600 rounded-lg font-bold"
                    >
                        ▶️ Jouer
                    </Link>
                </div>
            </div>
            <footer className="bg-gray-800 text-center p-4 text-gray-400">
              MyAirConsole
            </footer>
        </div>
    );
}
