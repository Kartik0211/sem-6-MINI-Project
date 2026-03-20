import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./AppContext";
import { motion } from "framer-motion";
import { UserPlus, CircleUser, Lock, ShieldCheck } from "lucide-react";

function New() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [data, setData] = useState({
    username: "",
    pswrd: "",
    cpswrd: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (data.username.length < 6) {
      alert("Username should have atleast 6 characters");
      setData((prev) => ({ ...prev, username: "" }));
    } else if (
      !/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%&]).{6,}$/.test(
        data.cpswrd
      )
    ) {
      alert(
        "Password must have at least 6 characters, including uppercase, lowercase, number, and special character"
      );
      setData((prev) => ({ ...prev, pswrd: "", cpswrd: "" }));
    } else {
      setUser(data.username);
      navigate("/details");
    }
  }

  return (
    <div className="flex h-screen bg-background items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="soft-card p-10 w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
            <UserPlus size={28} />
          </div>
          <h2 className="text-2xl font-black text-primary">Create Account</h2>
          <p className="text-secondary font-medium">Join us and start managing.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-secondary ml-1">Username</label>
            <div className="relative">
              <CircleUser size={20} className="absolute left-4 top-4 text-secondary" />
              <input
                type="text"
                name="username"
                value={data.username}
                placeholder="Choose a username"
                onChange={handleChange}
                className="input-soft pl-12 h-14"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-secondary ml-1">Password</label>
            <div className="relative">
              <Lock size={20} className="absolute left-4 top-4 text-secondary" />
              <input
                type="password"
                name="pswrd"
                value={data.pswrd}
                placeholder="Create a password"
                onChange={handleChange}
                className="input-soft pl-12 h-14"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-secondary ml-1">Confirm Password</label>
            <div className="relative">
              <ShieldCheck size={20} className="absolute left-4 top-4 text-secondary" />
              <input
                type="password"
                name="cpswrd"
                value={data.cpswrd}
                placeholder="Confirm your password"
                onChange={handleChange}
                className="input-soft pl-12 h-14"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary h-14 mt-4 font-bold text-lg shadow-[0_10px_20px_rgba(31,41,55,0.2)] hover:shadow-[0_15px_30px_rgba(31,41,55,0.3)] hover:-translate-y-1"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-secondary text-sm mt-6 font-medium">
          Already have an account?{" "}
          <button onClick={() => navigate("/existing")} className="text-accent hover:underline font-bold">
            Log in
          </button>
        </p>
      </motion.div>
    </div>
  );
}

export default New;