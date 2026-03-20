import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./AppContext";
import { User, Lock, LogIn } from "lucide-react";

function Existing() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    pswrd: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setUser(data.username);
    navigate("/dashboard");
  }

  return (
    <div className="flex h-screen bg-background items-center justify-center p-6">
      <div className="soft-card p-10 w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-primary">Welcome Back</h2>
          <p className="text-secondary text-sm mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="relative">
            <User size={18} className="absolute left-4 top-3.5 text-secondary" />
            <input
              type="text"
              name="username"
              value={data.username}
              placeholder="Username"
              onChange={handleChange}
              className="input-soft pl-12"
              required
            />
          </div>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-3.5 text-secondary" />
            <input
              type="password"
              name="pswrd"
              value={data.pswrd}
              placeholder="Password"
              onChange={handleChange}
              className="input-soft pl-12"
              required
            />
          </div>

          <button type="submit" className="btn-primary flex items-center justify-center gap-2 mt-2 w-full">
            <LogIn size={20} />
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
export default Existing;