import React from "react";

const ChatList = ({ chatList, onlineUsers, selectedChat, setSelectedChat }) => {
  return (
    <div style={{ width: "300px", borderRight: "1px solid #ccc", overflowY: "auto" }}>
      {chatList.map((chat) => (
        <div
          key={chat.user_id}
          onClick={() => setSelectedChat(chat)}
          style={{
            padding: "10px",
            backgroundColor: selectedChat?.user_id === chat.user_id ? "#eee" : "#fff",
            cursor: "pointer",
            borderBottom: "1px solid #ddd",
            position: "relative",
          }}
        >
          <div>
            {chat.username}{" "}
            {onlineUsers.includes(chat.user_id) && (
              <span style={{ color: "green", fontWeight: "bold" }}>●</span>
            )}
          </div>
          <div style={{ fontSize: "12px", color: "#555" }}>{chat.last_message}</div>
          {chat.unseen > 0 && (
            <span
              style={{
                position: "absolute",
                right: "10px",
                top: "15px",
                backgroundColor: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
              }}
            >
              {chat.unseen}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChatList;
