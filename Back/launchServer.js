import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { db } from './db.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

const port = process.env.PORT || 3000;

app.use(express.static('dist'));

const rooms = {};

io.on('connection', (socket) => {
    socket.on('join-game', async ({ code, playerName }, callback) => {
        const sessionRef = db.ref(`sessions/${code}`);
        const snapshot = await sessionRef.once('value');
        if (!snapshot.exists()) {
            if (callback) callback({ success: false, message: "Session introuvable" });
            return;
        }

        const playersSnapshot = await sessionRef.child('players').once('value');
        const players = playersSnapshot.val() || {};

        const nameAlreadyTaken = Object.values(players).some(p => p.playerName === playerName);
        if (nameAlreadyTaken) {
            if (callback) callback({ success: false, message: "Pseudo déjà utilisé dans cette partie" });
            return;
        }

        const isHost = Object.keys(players).length === 0;

        await sessionRef.child(`players/${socket.id}`).set({
            playerName,
            isHost
        });
        socket.join(code);
        const updatedPlayersSnapshot = await sessionRef.child('players').once('value');
        const updatedPlayers = updatedPlayersSnapshot.val() || {};
        const formatted = Object.entries(updatedPlayers).map(([id, data]) => ({
            id,
            ...data
        }));

        io.to(code).emit('update-players', formatted);

        if (callback) callback({ success: true, isHost });
    });
    socket.on("view-session", async ({ code }) => {
        const sessionRef = db.ref(`sessions/${code}`);
        const snapshot = await sessionRef.once("value");

        if (!snapshot.exists()) {
            await sessionRef.set({
                createdAt: Date.now(),
                players: {},
                hostId: null
            });
        }
        socket.join(code);
        const playersSnapshot = await sessionRef.child("players").once("value");
        const players = playersSnapshot.val() || {};
        const formatted = Object.entries(players).map(([id, data]) => ({
            id,
            ...data
        }));
        io.to(code).emit('update-players', formatted);
    });
    socket.on("controller-action", ({ code, action }) => {
        io.to(code).emit("controller-action", { action });
    });

});

app.get('/zeub', (req, res) => {

    res.send('Welcome to Zepub!');
});

server.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
});