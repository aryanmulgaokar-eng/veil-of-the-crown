import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { socket } from "./socket";

const GameContext = createContext(null);
const SESSION_KEY = "votc_session";

function loadSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch { return null; }
}

function saveSession(roomCode, playerName, reconnectToken) {
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ roomCode, playerName, reconnectToken: reconnectToken ?? null })); } catch {}
}

function clearSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch {}
}

export function GameProvider({ children }) {
  const [room, setRoom] = useState(null);
  const [myId, setMyId] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      setConnected(true);
      setMyId(socket.id);
      // attempt reconnect
      const sess = loadSession();
      if (sess?.roomCode && sess?.playerName) {
        socket.emit("join_room", {
          roomCode: sess.roomCode,
          playerName: sess.playerName,
          reconnectToken: sess.reconnectToken ?? null,
        });
      }
    });

    socket.on("disconnect", () => {
      setConnected(false);
      // attempt reconnect handled by socket.io auto-reconnect
    });

    socket.on("room_updated", (data) => {
      setRoom(data);
      setErrorMsg(null);
      // persist session
      if (data?.myReconnectToken) {
        const me = data.players?.find((p) => p.id === socket.id);
        if (me) saveSession(data.code, me.name, data.myReconnectToken);
      }
    });

    socket.on("error", ({ message }) => {
      setErrorMsg(message);
    });

    socket.on("kicked", () => {
      clearSession();
      setRoom(null);
    });

    socket.on("connect_error", () => {
      setConnected(false);
    });

    return () => { socket.disconnect(); };
  }, []);

  const me = room?.players?.find((p) => p.id === socket.id) ?? null;

  const emit = useCallback((event, data) => {
    socket.emit(event, data);
  }, []);

  const leaveRoom = useCallback(() => {
    socket.emit("leave_room");
    clearSession();
    setRoom(null);
  }, []);

  return (
    <GameContext.Provider value={{ room, me, myId, errorMsg, setErrorMsg, connected, emit, leaveRoom }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() { return useContext(GameContext); }
