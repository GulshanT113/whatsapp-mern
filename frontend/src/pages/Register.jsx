import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

import AuthCard from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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
      await API.post("/auth/register", form);

      navigate("/");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <AuthCard
      title="Register"
      footer={
        <>
          Already have account? <Link to="/">Login</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <AuthInput name="name" placeholder="Name" onChange={handleChange} />

        <AuthInput name="email" placeholder="Email" onChange={handleChange} />

        <AuthInput
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="btn btn-success w-100">Register</button>
      </form>
    </AuthCard>
  );
}

export default Register;
