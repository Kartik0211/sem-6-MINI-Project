import React, { useState, useEffect, useContext } from "react";
import Navbar from "./Navbar";
import { UserContext, TrendsContext } from "./AppContext";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { motion } from "framer-motion";
import { List, PieChart as PieChartIcon, TrendingUp, Filter, X } from "lucide-react";

function Trends() {
  const { user } = useContext(UserContext);
  const { trends, setTrends } = useContext(TrendsContext);
  const [sales, setSales] = useState([]);
  const [days, setDays] = useState("");
  const [view, setView] = useState("list");

  useEffect(() => {
    if (!user) return;
    axios
      .get(`http://localhost:9000/sales?user=${user}`)
      .then((res) => {
        setSales(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [user]);

  function filterByDate(saleDate) {
    if (!days) return true;
    const today = new Date();
    const d = new Date(saleDate);

    const pastDate = new Date();
    pastDate.setDate(today.getDate() - Number(days));
    return d >= pastDate && d <= today;
  }

  useEffect(() => {
    const filteredSales = sales.filter((s) => filterByDate(s.time));

    const groupedSales = filteredSales.reduce((acc, item) => {
      const existing = acc.find((s) => s.product === item.product);
      if (existing) {
        existing.quantity += Number(item.quantity);
        existing.totalCost += Number(item.totalCost);
      } else {
        acc.push({
          product: item.product,
          quantity: Number(item.quantity),
          totalCost: Number(item.totalCost),
        });
      }
      return acc;
    }, []);

    const trend = [...groupedSales].sort((a, b) => b.quantity - a.quantity);
    setTrends(trend);
  }, [sales, days, setTrends]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />

      <main className="flex-1 p-8 overflow-y-auto w-full flex flex-col">
        <div className="max-w-6xl mx-auto flex flex-col gap-6 w-full">
          <header className="mb-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-primary">Sales Trends</h1>
              <p className="text-secondary mt-1">Analyze top-performing products over time.</p>
            </div>

            {/* Floating Filter Bar */}
            <div className="flex items-center gap-2 bg-white rounded-2xl p-2 border border-border shadow-sm">
              <div className="flex items-center gap-2 px-3 text-secondary">
                <Filter size={18} />
                <span className="text-sm font-medium">Last</span>
              </div>
              <input
                type="number"
                name="days"
                value={days}
                placeholder="Days"
                onChange={(e) => setDays(e.target.value)}
                className="w-20 px-3 py-2 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all duration-300 text-center"
              />
              <span className="text-sm font-medium text-secondary pr-3">days</span>
              {days && (
                <button
                  onClick={() => setDays("")}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Clear Filter"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </header>

          <div className="flex gap-3 mb-4">
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                view === "list"
                  ? "bg-primary text-white shadow-soft"
                  : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-border"
              }`}
            >
              <List size={18} />
              Leaderboard
            </button>
            <button
              onClick={() => setView("chart")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                view === "chart"
                  ? "bg-primary text-white shadow-soft"
                  : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-border"
              }`}
            >
              <PieChartIcon size={18} />
              Distribution
            </button>
          </div>

          {view === "list" && (
            <div className="flex flex-col gap-4">
              {trends.length === 0 ? (
                <div className="soft-card p-10 text-center flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <TrendingUp size={32} />
                  </div>
                  <p className="text-secondary font-medium mt-2">No trends data available for the selected period.</p>
                </div>
              ) : (
                trends.map((value, index) => (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(index * 0.05, 0.5) }}
                    key={index}
                    className="soft-card p-5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      {/* Rank Indicator */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-lg
                        ${index === 0 ? 'bg-yellow-100 text-yellow-600' : 
                          index === 1 ? 'bg-gray-200 text-gray-600' : 
                          index === 2 ? 'bg-orange-100 text-orange-700' : 
                          'bg-gray-50 text-secondary border border-border'}
                      `}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-primary capitalize">{value.product}</h3>
                        <p className="text-sm text-secondary font-medium">{value.quantity} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-secondary mb-1">Total Revenue</p>
                      <p className="font-bold text-accent text-lg">₹{value.totalCost}</p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          )}

          {view === "chart" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="soft-card p-8 flex justify-center items-center pb-12"
            >
              {trends.length === 0 ? (
                <div className="text-center p-10 text-secondary">Not enough data to graph.</div>
              ) : (
                <PieChart width={500} height={400}>
                  <Pie
                    data={trends}
                    dataKey="quantity"
                    nameKey="product"
                    cx="50%"
                    cy="50%"
                    outerRadius={150}
                    fill="#8884d8"
                    label
                  >
                    {trends.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          ["#1DE9B6", "#0D47A1", "#FFC107", "#FF7043", "#AB47BC", "#29B6F6", "#66BB6A"][
                            index % 7
                          ]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip wrapperClassName="soft-card shadow-soft !border-none !rounded-xl !p-3" />
                  <Legend />
                </PieChart>
              )}
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Trends;