import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Hub from "./Hub";
import Controller from "./Controller";
import GamePage from "./GamePage";
import JoinPage from "./JoinPage";

export default function App() {
    const newCode = Math.floor(1000 + Math.random() * 9000);

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to={`/home/${newCode}`} />} />
                <Route path="/home/:code" element={<Home />} />

                <Route path="/hub" element={<Hub />} />
                <Route path="/controller/:code" element={<Controller />} />
                <Route path="/gamepage/:code" element={<GamePage />} />
                <Route path="/join" element={<JoinPage />} />
            </Routes>
        </Router>
    );
}