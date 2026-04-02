import { useEffect, useRef, useState } from "react";

import API from "../services/api";
import socket from "../services/socket";

import Sidebar from "../components/chat/Sidebar";
import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageInput from "../components/chat/MessageInput";

import useMobileView from "../hooks/useMobileView";
import { isUserOnline, isSeen } from "../utils/helpers";

function Chat() {
  const user = JSON.parse(sessionStorage.getItem("user"));

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);

  const [messages, setMessages] = useState([]);

  const [text, setText] = useState("");

  const [onlineUsers, setOnlineUsers] = useState([]);

  const [typing, setTyping] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  const scrollRef = useRef();

  const isMobileView = useMobileView();

  // ================= FETCH USERS =================

  const fetchUsers = async () => {
    try {
      const { data } = await API.get("/users");

      const filtered = data.filter((u) => u._id !== user._id);

      setUsers(filtered);
      setFilteredUsers(filtered);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= SEARCH USERS =================

  const handleSearch = (value) => {
    const filtered = users.filter((u) =>
      u.name.toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredUsers(filtered);
  };

  // ================= FETCH MESSAGES =================

  const fetchMessages = async (receiverId) => {
    try {
      const { data } = await API.get(`/messages/${receiverId}`);

      setMessages(data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= SEND MESSAGE =================

  const sendMessage = async () => {
    if (!text.trim() || !selectedUser) return;

    try {
      const { data } = await API.post("/messages", {
        receiverId: selectedUser._id,
        text,
      });

      setMessages((prev) => [...prev, data]);

      socket.emit("sendMessage", {
        senderId: user._id,
        receiverId: selectedUser._id,
        message: data.text,
      });

      setText("");
    } catch (err) {
      console.log(err);
    }
  };

  // ================= SOCKET EVENTS =================

  useEffect(() => {
    if (!user) return;

    socket.emit("addUser", user._id);

    const handleOnlineUsers = (users) => {
      setOnlineUsers(users);
    };

    const handleReceiveMessage = (data) => {
      if (data.senderId === selectedUser?._id) {
        setMessages((prev) => [
          ...prev,
          {
            senderId: data.senderId,
            text: data.message,
            createdAt: Date.now(),
          },
        ]);
      }
    };

    const handleTyping = (senderId) => {
      if (senderId === selectedUser?._id) {
        setTyping(true);
      }
    };

    const handleStopTyping = (senderId) => {
      if (senderId === selectedUser?._id) {
        setTyping(false);
      }
    };

    socket.on("getOnlineUsers", handleOnlineUsers);

    socket.on("receiveMessage", handleReceiveMessage);

    socket.on("typing", handleTyping);

    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.off("getOnlineUsers", handleOnlineUsers);

      socket.off("receiveMessage", handleReceiveMessage);

      socket.off("typing", handleTyping);

      socket.off("stopTyping", handleStopTyping);
    };
  }, [selectedUser, user]);

  // ================= AUTO SCROLL =================

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  // ================= INITIAL LOAD =================

  useEffect(() => {
    fetchUsers();
  }, []);

  // ================= DARK MODE =================

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div
      className={`container-fluid vh-100 ${
        darkMode ? "bg-dark text-white" : "bg-white text-dark"
      }`}
    >
      <div className="row h-100">
        <Sidebar
          filteredUsers={filteredUsers}
          isUserOnline={(id) => isUserOnline(onlineUsers, id)}
          handleSearch={handleSearch}
          setSelectedUser={setSelectedUser}
          fetchMessages={fetchMessages}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          isMobileView={isMobileView}
          selectedUser={selectedUser}
        />

        <div className="col-md-8 d-flex flex-column">
          {selectedUser ? (
            <>
              <ChatHeader
                selectedUser={selectedUser}
                isMobileView={isMobileView}
                setSelectedUser={setSelectedUser}
                typing={typing}
                isUserOnline={(id) => isUserOnline(onlineUsers, id)}
                darkMode={darkMode}
              />

              <MessageList
                messages={messages}
                user={user}
                isSeen={() => isSeen(onlineUsers, selectedUser)}
                darkMode={darkMode}
                scrollRef={scrollRef}
              />

              <MessageInput
                text={text}
                setText={setText}
                sendMessage={sendMessage}
                socket={socket}
                user={user}
                selectedUser={selectedUser}
                darkMode={darkMode}
              />
            </>
          ) : (
            <div className="d-flex justify-content-center align-items-center h-100">
              <h5>Select a conversation</h5>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Chat;
