import React from "react";
import { GameProvider, useGame } from "./GameContext";
import PlayerHUD from "./components/PlayerHUD";
import HomeScreen from "./screens/HomeScreen";
import LobbyScreen from "./screens/LobbyScreen";
import RoleRevealScreen from "./screens/RoleRevealScreen";
import CrisisScreen from "./screens/CrisisScreen";
import VoteScreen from "./screens/VoteScreen";
import InfluenceScreen from "./screens/InfluenceScreen";
import ResolutionScreen from "./screens/ResolutionScreen";
import FinalDebateScreen from "./screens/FinalDebateScreen";
import AccusationScreen from "./screens/AccusationScreen";
import GameOverScreen from "./screens/GameOverScreen";

function Router() {
  const { room, connected } = useGame();
  const phase = room?.phase;

  if (!room) return <HomeScreen />;

  switch (phase) {
    case "LOBBY":        return <LobbyScreen />;
    case "DEAL":         return <RoleRevealScreen />;
    case "CRISIS_REVEAL":
    case "DEBATE":       return <CrisisScreen />;
    case "POLICY_VOTE":  return <VoteScreen />;
    case "INFLUENCE":    return <InfluenceScreen />;
    case "RESOLUTION":   return <ResolutionScreen />;
    case "FINAL_DEBATE": return <FinalDebateScreen />;
    case "ACCUSATION":   return <AccusationScreen />;
    case "ENDED":        return <GameOverScreen />;
    default:             return <HomeScreen />;
  }
}

export default function App() {
  return (
    <GameProvider>
      <div className="app-wrap">
        <ConnBanner />
        <PlayerHUD />
        <Router />
      </div>
    </GameProvider>
  );
}

function ConnBanner() {
  const { connected, room } = useGame();
  if (connected || !room) return null;
  return (
    <div className="disconnected-banner">
      Reconnecting… your seat is held for 90 seconds.
    </div>
  );
}
