import React, { useState, useEffect, useRef } from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import Notifications from "./Notifications";

const App = () => {
  const [user, setUser] = useState({ id: 1, username: "mann" }); // Example logged-in user
  const [selectedChat, setSelectedChat] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [chatList, setChatList] = useState([]);

  const wsRef = useRef(null);

  useEffect(() => {
    // Connect to NotificationConsumer
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU2OTg5NDk1LCJpYXQiOjE3NTY5ODg4OTUsImp0aSI6ImU3YmU0Y2JjNjAyNDRjM2I5ZWRiYTcwNzUyNGY1ZDc1IiwidXNlcl9pZCI6IjIifQ.N_ZpFzpH_ntXEmRdOaYBCh4YgTVeR6Qigq4wNmWDN1o"; // Replace with actual token
    wsRef.current = new WebSocket(
      `ws://pixel-classes.onrender.com/ws/notifications/?token=${token}`
    );

    wsRef.current.onopen = () => console.log("Notification WebSocket connected");

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "online_status") {
        setOnlineUsers(data.online_ids);
      } else if (data.type === "new_message_notification") {
        setNotifications((prev) => [data, ...prev]);
        setChatList((prev) => updateChatList(prev, data));
      } else if (data.type === "total_unseen_count") {
        setChatList((prev) =>
          prev.map((c) =>
            c.user_id === data.user_id
              ? { ...c, unseen: data.total_unseen_count }
              : c
          )
        );
      }
    };

    wsRef.current.onclose = () => console.log("Notification WebSocket disconnected");

    return () => wsRef.current.close();
  }, []);

  const updateChatList = (prevList, msg) => {
    const existing = prevList.find(
      (c) => c.user_id === (msg.sender === user.username ? msg.receiver : msg.sender)
    );
    if (existing) {
      return prevList.map((c) =>
        c.user_id === existing.user_id
          ? { ...c, last_message: msg.message, unseen: msg.is_seen ? c.unseen : c.unseen + 1 }
          : c
      );
    } else {
      return [
        {
          user_id: msg.sender === user.username ? msg.receiver : msg.sender,
          username: msg.sender === user.username ? msg.receiver : msg.sender,
          last_message: msg.message,
          unseen: msg.is_seen ? 0 : 1,
        },
        ...prevList,
      ];
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <ChatList
        chatList={chatList}
        onlineUsers={onlineUsers}
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
      />
      {selectedChat && (
        <ChatWindow
          user={user}
          chatUser={selectedChat}
          wsNotifications={wsRef.current}
        />
      )}
      <Notifications notifications={notifications} />
    </div>
  );
};

export default App;
