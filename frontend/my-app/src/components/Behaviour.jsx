import React, { useState, useEffect, useContext } from "react";
import Navbar from "./Navbar";
import { UserContext } from "./AppContext";
import axios from "axios";
import { motion } from "framer-motion";
import { BrainCircuit, Filter, X, TrendingUp, Presentation } from "lucide-react";

function Behaviour() {
  const [sales, setSales] = useState([]);
  const [initstock, setInitstock] = useState([]);
  const [days, setDays] = useState("");

  const { user } = useContext(UserContext);

  // ------------------------ LOAD DATA ------------------------------------
  useEffect(() => {
    if (!user) return;
    axios
      .get(`http://localhost:9000/sales?user=${user}`)
      .then((res) => setSales(res.data))
      .catch((err) => console.log(err));

    axios
      .get(`http://localhost:9000/initstock?user=${user}`)
      .then((res) => setInitstock(res.data))
      .catch((err) => console.log(err));
  }, [user]);

  // ------------------------ FILTER BY DATE -------------------------------
  function filterByDate(saleDate) {
    if (!days) return true;

    const today = new Date();
    const d = new Date(saleDate);

    const pastDate = new Date();
    pastDate.setDate(today.getDate() - Number(days));

    return d >= pastDate && d <= today;
  }

  const filteredSales = sales.filter((s) => filterByDate(s.time));

  // ------------------------ GROUP SALES ----------------------------------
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
        costPerUnit: Number(item.costPerUnit),
      });
    }
    return acc;
  }, []);

  // ------------------------ CALCULATE GROSS PROFIT FOR THESE DAYS --------
  const invested = initstock.reduce((acc, item) => acc + item.total, 0);
  const salesDone = groupedSales.reduce((acc, item) => acc + item.totalCost, 0);
  const gross = salesDone - invested;

  // ------------------------ PRODUCT WISE PROFIT --------------------------
  const productProfits = groupedSales.map((item) => {
    const initial = initstock.find((s) => s.product === item.product);

    if (!initial) {
      return {
        product: item.product,
        profit: 0,
      };
    }

    const profit =
      (item.costPerUnit - Number(initial.costPerUnit)) * item.quantity;

    return {
      product: item.product,
      profit,
    };
  });

  // ------------------------ CONTRIBUTION --------------------------------
  const contributions = productProfits.map((p) => {
    const contri = gross ? (p.profit / gross) * 100 : 0;

    return {
      product: p.product,
      profit: p.profit.toFixed(2),
      contribution: contri.toFixed(2),
    };
  });

  contributions.sort((a, b) => b.contribution - a.contribution);

  // ----------------------------- UI --------------------------------------
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />

      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <header className="mb-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-primary">Behaviour Tracking</h1>
              <p className="text-secondary mt-1">Product contribution to overall profit.</p>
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

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="soft-card p-6 flex flex-col md:flex-row gap-4 justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 border-none">
             <div className="flex items-center gap-4">
               <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm">
                 <TrendingUp size={28} />
               </div>
               <div>
                 <p className="text-sm font-bold text-blue-800/70">Total Gross Profit</p>
                 <p className="text-xs text-blue-800/50 mt-1">for {days ? `the last ${days} days` : "all time"}</p>
               </div>
             </div>
             <div className="text-3xl font-black text-blue-900">
               ₹{gross}
             </div>
          </motion.div>

          {contributions.length === 0 ? (
            <div className="soft-card p-10 text-center flex flex-col items-center gap-3 mt-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                <BrainCircuit size={32} />
              </div>
              <p className="text-secondary font-medium mt-2">No product behaviour data found for this period.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
               {contributions.map((c, index) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(index * 0.05, 0.5) }}
                    key={index}
                    className="soft-card p-6 flex flex-col justify-between group overflow-hidden relative"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                           ${index === 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}
                         `}>
                           #{index + 1}
                         </div>
                         <h3 className="font-bold text-lg text-primary capitalize">{c.product}</h3>
                      </div>
                    </div>
                    
                    <div className="flex items-end justify-between border-t border-border/50 pt-4">
                       <div>
                         <p className="text-xs text-secondary font-medium mb-1">Profit share</p>
                         <p className="font-bold text-green-600">₹{c.profit}</p>
                       </div>
                       <div className="text-right">
                         <p className="text-xs text-secondary font-medium mb-1">Contribution</p>
                         <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 px-2 py-1 rounded-md text-sm font-bold">
                           {c.contribution}%
                         </div>
                       </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Behaviour;
