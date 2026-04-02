function ContactItem({ user, isOnline, onClick }) {
  return (
    <div
      className="p-3 border-bottom"
      style={{ cursor: "pointer" }}
      onClick={onClick}
    >
      <div className="d-flex align-items-center">
        <img
          src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
          alt="avatar"
          className="rounded-circle me-2"
          width="40"
        />

        <span
          className="me-2 rounded-circle"
          style={{
            width: "10px",
            height: "10px",
            backgroundColor: isOnline ? "green" : "gray",
          }}
        ></span>

        {user.name}
      </div>
    </div>
  );
}

export default ContactItem;
