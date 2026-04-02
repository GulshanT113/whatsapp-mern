import ContactItem from "./ContactItem";

function Sidebar({
  filteredUsers,
  isUserOnline,
  handleSearch,
  setSelectedUser,
  fetchMessages,
  darkMode,
  toggleDarkMode,
  isMobileView,
  selectedUser,
}) {
  return (
    <div
      className={`col-md-4 border-end overflow-auto ${
        isMobileView && selectedUser ? "d-none" : ""
      }`}
    >
      {/* HEADER */}

      <div className="p-3 border-bottom bg-success text-white">
        <strong>WhatsApp Clone</strong>

        <button
          className="btn btn-light btn-sm float-end ms-2"
          onClick={() => {
            sessionStorage.removeItem("user");
            window.location.href = "/";
          }}
        >
          Logout
        </button>

        <button
          className="btn btn-dark btn-sm float-end"
          onClick={toggleDarkMode}
        >
          🌙
        </button>
      </div>

      {/* SEARCH */}

      <div className="p-2">
        <input
          className={`form-control ${
            darkMode ? "bg-secondary text-white" : ""
          }`}
          placeholder="Search contact..."
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* CONTACT LIST */}

      {filteredUsers.map((u) => (
        <ContactItem
          key={u._id}
          user={u}
          isOnline={isUserOnline(u._id)}
          onClick={() => {
            setSelectedUser(u);
            fetchMessages(u._id);
          }}
        />
      ))}
    </div>
  );
}

export default Sidebar;
