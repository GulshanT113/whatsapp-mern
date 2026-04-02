function ChatHeader({
  selectedUser,
  isMobileView,
  setSelectedUser,
  typing,
  isUserOnline,
  darkMode,
}) {
  return (
    <div
      className={`p-3 border-bottom ${
        darkMode ? "bg-secondary text-white" : "bg-light"
      }`}
    >
      <div className="d-flex align-items-center">
        {isMobileView && (
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={() => setSelectedUser(null)}
          >
            ←
          </button>
        )}

        <img
          src={`https://api.dicebear.com/7.x/initials/svg?seed=${selectedUser.name}`}
          width="35"
          className="me-2"
        />

        <strong>{selectedUser.name}</strong>

        {typing ? (
          <small className="ms-2 text-warning">typing...</small>
        ) : (
          <small className="ms-2 text-muted">
            {isUserOnline(selectedUser._id) ? "online" : "last seen recently"}
          </small>
        )}
      </div>
    </div>
  );
}

export default ChatHeader;
