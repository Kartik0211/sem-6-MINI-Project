import { useState, useContext, useEffect } from "react";
import Navbar from "./Navbar";
import Context from "./Context";
import Rems from "./Rems";
import Trends from "./Trends";
import { UserContext, SalesContext } from "./AppContext";
import axios from "axios";
import { motion } from "framer-motion";
import { Plus, IndianRupee, Hash, Package, Calendar } from "lucide-react";

const Sales = () => {
  const { user } = useContext(UserContext);
  const { sales, setSales } = useContext(SalesContext);

  const [formData, setFormData] = useState({
    product: "",
    time: "",
    quantity: "",
    costPerUnit: "",
  });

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
  }, [user, setSales]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { product, time, quantity, costPerUnit } = formData;

    if (!product || !time || !quantity || !costPerUnit) return;

    const totalCost = Number(quantity) * Number(costPerUnit);

    const newSale = {
      product,
      time: new Date(formData.time),
      quantity: Number(quantity),
      costPerUnit: Number(costPerUnit),
      totalCost,
      user,
    };

    setSales([newSale, ...sales]);
    axios
      .post("http://localhost:9000/sales", { user: user, sale: newSale })
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });

    setFormData({ product: "", time: "", quantity: "", costPerUnit: "" });
  };

  const sortedSales = [...sales].sort(
    (a, b) => new Date(b.time) - new Date(a.time)
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />
      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <header className="mb-2">
            <h1 className="text-3xl font-bold text-primary">Daily Sales Entry</h1>
            <p className="text-secondary mt-1">Record and track your daily product sales.</p>
          </header>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="soft-card p-6 w-full lg:w-1/3 shrink-0 sticky top-0"
            >
              <h2 className="text-xl font-bold mb-6 text-primary flex items-center gap-2">
                <Plus size={20} className="text-accent" />
                Add New Sale
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="relative">
                  <Package size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="text"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    placeholder="Product Name"
                    className="input-soft pl-10"
                  />
                </div>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="date"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="input-soft pl-10"
                  />
                </div>
                <div className="relative">
                  <Hash size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Quantity"
                    className="input-soft pl-10"
                  />
                </div>
                <div className="relative">
                  <IndianRupee size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="number"
                    name="costPerUnit"
                    value={formData.costPerUnit}
                    onChange={handleChange}
                    placeholder="Cost per Unit"
                    className="input-soft pl-10"
                  />
                </div>
                <button type="submit" className="btn-primary mt-2 flex items-center justify-center gap-2">
                  <Plus size={18} />
                  Add Sale
                </button>
              </form>
            </motion.div>

            {/* Sales List Grid Section */}
            <div className="w-full lg:w-2/3 flex flex-col gap-4 pb-10">
              {sortedSales.length === 0 ? (
                <div className="soft-card p-10 text-center flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <ShoppingCart size={32} />
                  </div>
                  <p className="text-secondary font-medium mt-2">No sales recorded yet</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sortedSales.map((s, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.05, 0.5) }} /* Cap delay to not take too long */
                      key={i}
                      className="soft-card p-5 group flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                            <Package size={18} />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-primary leading-tight">{s.product}</h3>
                            <p className="text-xs text-secondary mt-0.5 font-medium">{new Date(s.time).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold inline-block">
                            + {s.quantity} units
                          </span>
                        </div>
                      </div>
                      
                      <div className="border-t border-border/50 pt-4 flex justify-between items-end mt-auto">
                        <div>
                          <p className="text-xs text-secondary mb-1">Unit Cost</p>
                          <p className="font-semibold text-primary">₹{s.costPerUnit}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-secondary mb-1">Total</p>
                          <p className="font-bold text-accent text-lg">₹{s.totalCost}</p>
                        </div>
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
};

export default Sales;