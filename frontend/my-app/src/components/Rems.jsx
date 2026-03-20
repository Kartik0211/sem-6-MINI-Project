import React, { useState, useEffect, useContext } from "react";
import Navbar from "./Navbar";
import { UserContext, RemContext } from "./AppContext";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { motion } from "framer-motion";
import { List, PieChart as PieChartIcon, Archive } from "lucide-react";

function Rems() {
  const { user } = useContext(UserContext);
  const { rems, setRems } = useContext(RemContext);
  const [initstock, setInitstock] = useState([]);
  const [sales, setSales] = useState([]);
  const [view, setView] = useState("list");

  useEffect(() => {
    if (!user) return;
    
    axios
      .get(`http://localhost:9000/initstock?user=${user}`)
      .then((res) => {
        setInitstock(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    axios
      .get(`http://localhost:9000/sales?user=${user}`)
      .then((res) => {
        setSales(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [user]);

  useEffect(() => {
    const groupedSales = sales.reduce((acc, item) => {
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

    const rem = initstock.map((item) => {
      const sp = groupedSales.find((s) => s.product === item.product);
      const sq = sp ? sp.quantity : 0;

      return {
        product: item.product,
        quantity: Number(item.quantity) - sq,
      };
    });

    const sorted = rem.sort((a, b) => a.quantity - b.quantity);
    setRems(sorted);
  }, [initstock, sales, setRems]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />

      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <header className="mb-2">
            <h1 className="text-3xl font-bold text-primary">Remaining Stock</h1>
            <p className="text-secondary mt-1">Current inventory levels mapped against recent sales.</p>
          </header>

          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                view === "list" ? "bg-primary text-white shadow-soft" : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-border"
              }`}
            >
              <List size={18} />
              List View
            </button>
            <button
              onClick={() => setView("chart")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                view === "chart" ? "bg-primary text-white shadow-soft" : "bg-white text-secondary hover:text-primary hover:bg-gray-50 border border-border"
              }`}
            >
              <PieChartIcon size={18} />
              Chart View
            </button>
          </div>

          {view === "list" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rems.length === 0 ? (
                <div className="col-span-full soft-card p-10 text-center flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <Archive size={32} />
                  </div>
                  <p className="text-secondary font-medium mt-2">No remaining stock data found.</p>
                </div>
              ) : (
                rems.map((value, index) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(index * 0.05, 0.5) }}
                    key={index}
                    className="soft-card p-6 flex flex-row items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-500">
                        <Archive size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-secondary">Product</p>
                        <h3 className="font-bold text-lg text-primary capitalize">{value.product}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-4 py-2 rounded-xl font-bold text-sm ${
                        value.quantity < 10 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                      }`}>
                        {value.quantity} left
                      </span>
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
              <PieChart width={500} height={400}>
                <Pie
                  data={rems}
                  dataKey="quantity"
                  nameKey="product"
                  cx="50%"
                  cy="50%"
                  outerRadius={150}
                  fill="#8884d8"
                  label
                >
                  {rems.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        ["#0D47A1", "#1DE9B6", "#FFC107", "#FF7043", "#66BB6A"][
                          index % 5
                        ]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip wrapperClassName="soft-card shadow-soft !border-none !rounded-xl !p-3" />
                <Legend />
              </PieChart>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Rems;