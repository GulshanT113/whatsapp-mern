function MessageInput({
  text,
  setText,
  sendMessage,
  socket,
  user,
  selectedUser,
  darkMode,
}) {
  return (
    <div className="p-3 border-top d-flex">
      <input
        className={`form-control me-2 ${
          darkMode ? "bg-secondary text-white" : ""
        }`}
        placeholder="Type message..."
        value={text}
        onChange={(e) => {
          setText(e.target.value);

          socket.emit("typing", {
            senderId: user._id,
            receiverId: selectedUser._id,
          });

          if (window.typingTimeout) clearTimeout(window.typingTimeout);

          window.typingTimeout = setTimeout(() => {
            socket.emit("stopTyping", {
              senderId: user._id,
              receiverId: selectedUser._id,
            });
          }, 800);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button type="button" className="btn btn-success" onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}

export default MessageInput;
