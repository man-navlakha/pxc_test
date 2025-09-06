import React, { useState, useEffect, useRef } from "react";

const ChatWindow = ({ user, chatUser, wsNotifications }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const wsRef = useRef(null);

  useEffect(() => {
    // Connect to ChatConsumer for selected chat
    wsRef.current = new WebSocket(
      `ws://pixel-classes.onrender.com/ws/chat/${chatUser.username}/`
    );

    wsRef.current.onopen = () => console.log("Chat WebSocket connected");

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "chat") {
        setMessages((prev) => [...prev, data]);
      } else if (data.type === "seen") {
        setMessages((prev) =>
          prev.map((m) => (m.id === data.message_id ? { ...m, is_seen: true } : m))
        );
      }
    };

    wsRef.current.onclose = () => console.log("Chat WebSocket disconnected");

    return () => wsRef.current.close();
  }, [chatUser.username]);

  const sendMessage = () => {
    if (input.trim() === "") return;
    const tempId = Date.now();
    wsRef.current.send(
      JSON.stringify({
        type: "chat",
        sender: user.username,
        receiver: chatUser.username,
        message: input,
        tempId,
      })
    );
    setMessages((prev) => [...prev, { sender: user.username, message: input, temp_id: tempId }]);
    setInput("");
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, padding: "10px", overflowY: "auto" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === user.username ? "right" : "left",
              margin: "5px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                backgroundColor: msg.sender === user.username ? "#aee1f9" : "#eee",
                padding: "5px 10px",
                borderRadius: "10px",
                maxWidth: "70%",
              }}
            >
              {msg.message}
              {msg.is_seen && msg.sender === user.username && (
                <span style={{ fontSize: "10px", marginLeft: "5px" }}>✓</span>
              )}
            </span>
          </div>
        ))}
      </div>
      <div style={{ padding: "10px", borderTop: "1px solid #ccc", display: "flex" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: "10px", borderRadius: "20px", border: "1px solid #ccc" }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          style={{ marginLeft: "10px", padding: "10px 15px", borderRadius: "20px" }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
