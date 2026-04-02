function MessageList({ messages, user, isSeen, darkMode, scrollRef }) {
  return (
    <div className="flex-grow-1 overflow-auto p-3" ref={scrollRef}>
      {messages.map((msg, i) => {
        const isOwn =
          String(msg.senderId?._id || msg.senderId) === String(user._id);

        return (
          <div
            key={i}
            className={`d-flex mb-2 ${
              isOwn ? "justify-content-end" : "justify-content-start"
            }`}
          >
            <div
              className={`p-2 rounded ${
                isOwn
                  ? "bg-success text-white"
                  : darkMode
                    ? "bg-secondary text-white"
                    : "bg-light"
              }`}
            >
              {msg.text}

              <div
                style={{
                  fontSize: "10px",
                }}
              >
                {new Date(msg.createdAt).toLocaleTimeString()}

                {isOwn && <span className="ms-1">{isSeen() ? "✔✔" : "✔"}</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MessageList;
