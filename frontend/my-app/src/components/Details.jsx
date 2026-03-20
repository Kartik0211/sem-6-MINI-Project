import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext, ShopContext } from "./AppContext";
import axios from "axios";
import { Store, FileText, CheckCircle } from "lucide-react";

function Details() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [data, setData] = useState({
    shop: "",
    detail: "",
  });
  const { details, setDetails } = useContext(ShopContext);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setDetails([data, ...details]);
    const payload = { ...data, user: user };

    axios
      .post("http://localhost:9000/details", payload)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
    navigate("/dashboard");
  }

  return (
    <div className="flex h-screen bg-background items-center justify-center p-6">
      <div className="soft-card p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Store size={32} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-primary">Add Shop Details</h2>
          <p className="text-secondary text-sm mt-1">Register a new shop in the system</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="relative">
            <Store size={18} className="absolute left-4 top-3.5 text-secondary" />
            <input
              type="text"
              name="shop"
              value={data.shop}
              placeholder="Shop Name"
              onChange={handleChange}
              className="input-soft pl-12"
              required
            />
          </div>
          <div className="relative">
            <FileText size={18} className="absolute left-4 top-3.5 text-secondary" />
            <input
              type="text"
              name="detail"
              value={data.detail}
              placeholder="Shop Details"
              onChange={handleChange}
              className="input-soft pl-12"
              required
            />
          </div>

          <button type="submit" className="btn-primary flex items-center justify-center gap-2 mt-2 w-full">
            <CheckCircle size={20} />
            Submit Details
          </button>
        </form>
      </div>
    </div>
  );
}
export default Details;