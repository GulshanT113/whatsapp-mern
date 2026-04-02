function AuthInput({ type = "text", name, placeholder, onChange }) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className="form-control mb-3"
      onChange={onChange}
    />
  );
}

export default AuthInput;
