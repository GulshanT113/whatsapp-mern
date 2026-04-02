import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

import AuthCard from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post("/auth/login", form);

      sessionStorage.setItem("user", JSON.stringify(data));

      navigate("/chat");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <AuthCard
      title="Login"
      footer={
        <>
          No account? <Link to="/register">Register</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <AuthInput name="email" placeholder="Email" onChange={handleChange} />

        <AuthInput
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="btn btn-success w-100">Login</button>
      </form>
    </AuthCard>
  );
}

export default Login;
