import React, { useState, useEffect, useRef } from "react";
import { useGame } from "../GameContext";

export default function ChatDrawer({ defaultOpen = false }) {
  const { room, me, emit } = useGame();
  const [open, setOpen] = useState(defaultOpen);
  const [text, setText] = useState("");
  const msgRef = useRef(null);
  const messages = room?.chat ?? [];

  useEffect(() => {
    if (open && msgRef.current) {
      msgRef.current.scrollTop = msgRef.current.scrollHeight;
    }
  }, [messages, open]);

  function send() {
    const t = text.trim();
    if (!t) return;
    emit("chat_message", { text: t });
    setText("");
  }

  function onKey(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  }

  const unread = !open && messages.length > 0;

  return (
    <>
      <div className="chat-spacer" />
      <div className="chat-drawer">
        <div className="chat-toggle" onClick={() => setOpen((o) => !o)}>
          <span>💬 Chat</span>
          {unread && <span style={{ marginLeft: 4, color: "var(--gold)", fontSize: 11 }}>●</span>}
          <span style={{ marginLeft: "auto", fontSize: 16 }}>{open ? "✕" : "▴"}</span>
        </div>
        <div className={`chat-body${open ? " open" : ""}`}>
          <div className="chat-messages" ref={msgRef}>
            {messages.length === 0 && (
              <span className="text-muted">No messages yet.</span>
            )}
            {messages.map((msg, i) => (
              <div key={i} className="chat-msg">
                <span className="chat-sender">{msg.emoji} {msg.sender}</span>
                <span className="chat-text">{msg.text}</span>
              </div>
            ))}
          </div>
          <div className="chat-input-row">
            <input
              className="chat-input"
              placeholder="Say something..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={onKey}
              maxLength={200}
            />
            <button className="btn btn-primary btn-sm chat-send" onClick={send}>Send</button>
          </div>
        </div>
      </div>
    </>
  );
}
