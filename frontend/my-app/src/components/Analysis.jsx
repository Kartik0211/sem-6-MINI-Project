import React, { useState, useEffect, useContext } from "react";
import Navbar from "./Navbar";
import { UserContext, InvestContext, SalesdContext, GrossContext, MarginContext } from "./AppContext";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { List, PieChart as PieChartIcon, Activity, TrendingUp, IndianRupee, Sparkles } from "lucide-react";

function Analysis() {
  const { user } = useContext(UserContext);
  const { invest, setInvest } = useContext(InvestContext);
  const { salesd, setSalesd } = useContext(SalesdContext);
  const { gross, setGross } = useContext(GrossContext);
  const { margin, setMargin } = useContext(MarginContext);
  
  const [days1, setDays1] = useState("");
  const [sales, setSales] = useState([]);
  const [initstock, setInitstock] = useState([]);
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

    axios
      .get(`http://localhost:9000/initstock?user=${user}`)
      .then((res) => {
        setInitstock(res.data);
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

  const filteredSales = sales.filter((s) => filterByDate(s.time));

  const groupedSales = filteredSales.reduce((acc, item) => {
    const existing = acc.find((s) => s.product === item.product);
    if (existing) {
      existing.quantity += Number(item.quantity);
    } else {
      acc.push({
        product: item.product,
        quantity: Number(item.quantity),
        costPerUnit: Number(item.costPerUnit),
      });
    }
    return acc;
  }, []);

  const groupedSales1 = filteredSales.reduce((acc, item) => {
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

  useEffect(() => {
    const marginprofit = groupedSales.reduce((acc, item) => {
      const item2 = initstock.find((s) => s.product === item.product);
      if (!item2) return acc;
      const item1 = (item.costPerUnit - item2.costPerUnit) * item.quantity;
      return acc + item1;
    }, 0);
    setMargin(marginprofit);

    const invested = initstock.reduce((acc, item) => acc + item.total, 0);
    setInvest(invested);
    const totalsales = groupedSales1.reduce((acc, item) => acc + item.totalCost, 0);
    setSalesd(totalsales);
    const grossprofit = totalsales - invested;
    setGross(grossprofit);
  }, [sales, initstock, groupedSales, groupedSales1, setMargin, setInvest, setSalesd, setGross]);

  const investedSalesData = [
    { name: "Invested", value: invest },
    { name: "Sales", value: salesd },
  ];

  const profitData = [
    { name: "Margin Profit", value: margin },
    { name: "Gross Profit", value: gross },
  ];

  const COLORS = ["#0088FE", "#FF8042", "#00C49F", "#FFBB28"];

  function handlepred() {
    axios
      .post("http://localhost:5000/predict", {
        days: days1,
        user: user,
      })
      .then((res) => {
        console.log(res.data);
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
            <h1 className="text-3xl font-bold text-primary">Financial Analysis</h1>
            <p className="text-secondary mt-1">Review profitability and financial metrics.</p>
          </header>

          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                view === "list" ? "bg-primary text-white shadow-soft" : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-border"
              }`}
            >
              <Activity size={18} />
              Metrics
            </button>
            <button
              onClick={() => setView("chart")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                view === "chart" ? "bg-primary text-white shadow-soft" : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-border"
              }`}
            >
              <PieChartIcon size={18} />
              Charts
            </button>
          </div>

          {view === "list" && (
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} className="soft-card p-6 flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                    <IndianRupee size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-secondary">Amount Invested</h3>
                    <p className="text-2xl font-bold text-primary mt-1">₹{invest}</p>
                  </div>
                </motion.div>
                
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="soft-card p-6 flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-secondary">Sales Done</h3>
                    <p className="text-2xl font-bold text-primary mt-1">₹{salesd}</p>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="soft-card p-6 flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-50 text-green-500 flex items-center justify-center">
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-secondary">Margin Profit</h3>
                    <p className="text-2xl font-bold text-primary mt-1">₹{margin}</p>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="soft-card p-6 flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-secondary">Gross Profit</h3>
                    <p className="text-2xl font-bold text-primary mt-1">₹{gross}</p>
                  </div>
                </motion.div>
              </div>

              {/* Prediction Form Section */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="soft-card p-8 mt-4">
                <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                  <Sparkles size={20} className="text-accent" /> Run Prediction Model
                </h3>
                <div className="flex gap-4 items-center">
                  <input
                    type="number"
                    placeholder="Enter days"
                    value={days1}
                    name="days1"
                    onChange={(e) => setDays1(e.target.value)}
                    className="input-soft w-48"
                  />
                  <button onClick={handlepred} className="btn-primary">
                    Run Prediction
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {view === "chart" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="soft-card p-6 flex flex-col items-center">
                <h3 className="text-lg font-bold text-primary mb-4">Invested vs Sales</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={investedSalesData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {investedSalesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip wrapperClassName="soft-card shadow-soft !border-none !rounded-xl !p-3" />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="soft-card p-6 flex flex-col items-center">
                <h3 className="text-lg font-bold text-primary mb-4">Margin vs Gross Profit</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={profitData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {profitData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index + 2]} />
                      ))}
                    </Pie>
                    <Tooltip wrapperClassName="soft-card shadow-soft !border-none !rounded-xl !p-3" />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Analysis;