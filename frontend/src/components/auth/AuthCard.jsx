function AuthCard({ title, children, footer }) {
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">{title}</h3>

        {children}

        <p className="mt-3 text-center">{footer}</p>
      </div>
    </div>
  );
}

export default AuthCard;
