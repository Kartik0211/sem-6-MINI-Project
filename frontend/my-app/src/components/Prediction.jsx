import React, { useState, useEffect, useContext } from "react";
import { UserContext } from "./AppContext";
import axios from "axios";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { Lightbulb, CalendarDays, TrendingUp, Package } from "lucide-react";

function Prediction() {
  const [days, setDays] = useState("");
  const [prediction, setPrediction] = useState([]);
  const { user } = useContext(UserContext);

  function handleChange(e) {
    setDays(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!user) return;
    
    axios
      .post("http://127.0.0.1:5000/predict", { days: days, user: user })
      .then((res) => {
        setPrediction(res.data.prediction); 
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />
      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <header className="mb-2">
            <h1 className="text-3xl font-bold text-primary">Sales Prediction</h1>
            <p className="text-secondary mt-1">AI-powered forecasting based on your historical data.</p>
          </header>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="soft-card p-6 w-full lg:w-1/3 shrink-0 sticky top-0"
            >
              <h2 className="text-xl font-bold mb-6 text-primary flex items-center gap-2">
                <Lightbulb size={20} className="text-accent" />
                Forecast Model
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="relative">
                  <CalendarDays size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="number"
                    name="days"
                    value={days}
                    onChange={handleChange}
                    placeholder="Days to forecast"
                    className="input-soft pl-10"
                    min="1"
                    max="365"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary mt-2 flex items-center justify-center gap-2">
                  <TrendingUp size={18} />
                  Generate Prediction
                </button>
              </form>
            </motion.div>

             {/* Output Section */}
             <div className="w-full lg:w-2/3 flex flex-col gap-4 pb-10">
              {Object.keys(prediction).length === 0 ? (
                <div className="soft-card p-10 text-center flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-300">
                    <Lightbulb size={32} />
                  </div>
                  <p className="text-secondary font-medium mt-2">Enter days and run model to see predictions.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                   <h3 className="font-bold text-primary mb-2">Detailed Forecast</h3>
                   {Object.entries(prediction).map(([product, data], i) => (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: Math.min(i * 0.05, 0.5) }}
                      key={i}
                      className="soft-card p-5 flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                           <Package size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-primary capitalize">{product}</h4>
                          <p className="text-sm font-medium text-secondary">Est. {data.total_quantity} units</p>
                        </div>
                      </div>
                      <div className="text-right">
                         <p className="text-xs text-secondary mb-1">Projected Revenue</p>
                         <p className="font-bold text-xl text-green-600">₹{data.total_sales}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Prediction;