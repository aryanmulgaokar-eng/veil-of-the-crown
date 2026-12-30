import React, { useState } from "react";
import { GameProvider, useGame } from "./GameContext";
import PlayerHUD from "./components/PlayerHUD";
import CookieBanner from "./components/CookieBanner";
import PrivacyModal from "./components/PrivacyModal";
import HomeScreen from "./screens/HomeScreen";
import MerchScreen from "./screens/MerchScreen";
import LobbyScreen from "./screens/LobbyScreen";
import RoleRevealScreen from "./screens/RoleRevealScreen";
import CrisisScreen from "./screens/CrisisScreen";
import VoteScreen from "./screens/VoteScreen";
import InfluenceScreen from "./screens/InfluenceScreen";
import ResolutionScreen from "./screens/ResolutionScreen";
import FinalDebateScreen from "./screens/FinalDebateScreen";
import AccusationScreen from "./screens/AccusationScreen";
import GameOverScreen from "./screens/GameOverScreen";

function Router({ onMerch }) {
  const { room, connected } = useGame();
  const phase = room?.phase;

  if (!room) return <HomeScreen onMerch={onMerch} />;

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
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showMerch, setShowMerch] = useState(false);
  return (
    <GameProvider>
      <div className="app-wrap">
        <ConnBanner />
        {showMerch ? (
          <MerchScreen onBack={() => setShowMerch(false)} />
        ) : (
          <>
            <PlayerHUD />
            <Router onMerch={() => setShowMerch(true)} />
            <CookieBanner onShowPrivacy={() => setShowPrivacy(true)} />
            {showPrivacy && <PrivacyModal onClose={() => setShowPrivacy(false)} />}
          </>
        )}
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
