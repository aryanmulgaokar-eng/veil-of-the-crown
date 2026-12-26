import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { socket } from "./socket";
import { trackEvent } from "./analytics";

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
  const [isPro, setIsPro] = useState(false);

  // Pro: pick up Stripe session ID from redirect, or verify cached token
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session");

    if (sessionId) {
      // Fresh redirect from Stripe — verify payment and receive a token
      window.history.replaceState({}, "", window.location.pathname);
      fetch("/verify-pro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (d.isPro && d.token) {
            try { localStorage.setItem("crownzy_pro_token", d.token); } catch {}
            setIsPro(true);
          }
        })
        .catch(() => {});
      return;
    }

    // Subsequent visits: verify the cached token
    const token = (() => { try { return localStorage.getItem("crownzy_pro_token"); } catch { return null; } })();
    if (token) {
      fetch(`/verify-pro?token=${token}`)
        .then((r) => r.json())
        .then((d) => setIsPro(!!d.isPro))
        .catch(() => {});
    }
  }, []);

  function getProToken() {
    try { return localStorage.getItem("crownzy_pro_token") ?? undefined; } catch { return undefined; }
  }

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

  // Analytics: fire events on key phase transitions
  const prevPhaseRef = useRef(null);
  useEffect(() => {
    const phase = room?.phase;
    if (!phase || phase === prevPhaseRef.current) return;
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = phase;
    const players = room?.players?.filter((p) => p.connected).length ?? 0;

    if (phase === "DEAL") {
      // Game started (DEAL is the first post-lobby phase)
      trackEvent("vc_match_started", { preset: room?.preset, player_count: players });
    } else if (phase === "RESOLUTION") {
      trackEvent("vc_chapter_resolved", { chapter: (room?.chapterIndex ?? 0) + 1 });
    } else if (phase === "ENDED") {
      trackEvent("vc_match_completed", {
        winner: room?.gameWinner,
        stability: room?.stability,
        discord: room?.discord,
        chapters: room?.chapterLog?.length ?? 0,
        preset: room?.preset,
      });
    } else if (phase === "LOBBY" && prev === "ENDED") {
      trackEvent("vc_play_again");
    }
  }, [room]);

  const emit = useCallback((event, data) => {
    socket.emit(event, data);
  }, []);

  const leaveRoom = useCallback(() => {
    socket.emit("leave_room");
    clearSession();
    setRoom(null);
  }, []);

  return (
    <GameContext.Provider value={{ room, me, myId, errorMsg, setErrorMsg, connected, emit, leaveRoom, isPro, getProToken }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() { return useContext(GameContext); }
