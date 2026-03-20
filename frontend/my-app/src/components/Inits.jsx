import React, { useState, useEffect, useContext } from "react";
import Navbar from "./Navbar";
import { UserContext, StockContext } from "./AppContext";
import axios from "axios";
import { motion } from "framer-motion";
import { Plus, Package, Hash, IndianRupee } from "lucide-react";

function Inits() {
  const { initstock, setInitstock } = useContext(StockContext);
  const { user } = useContext(UserContext);

  const [init, setInit] = useState({
    product: "",
    quantity: "",
    cost: "",
  });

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
  }, [user, setInitstock]);

  function handleChange(e) {
    setInit({ ...init, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!init.product || !init.quantity || !init.cost) return;

    const quantity = Number(init.quantity);
    const cost = Number(init.cost);
    const total = Number(init.quantity) * cost;

    const newData = {
      product: init.product.trim().toLowerCase(), // normalize product name
      quantity,
      total,
      costPerUnit: cost,
      user,
    };

    const existingIndex = initstock.findIndex(
      (item) => item.product.toLowerCase() === newData.product
    );

    let updatedStock;
    if (existingIndex !== -1) {
      updatedStock = [...initstock];
      updatedStock[existingIndex].quantity =
        Number(updatedStock[existingIndex].quantity) + quantity;
      updatedStock[existingIndex].total =
        Number(updatedStock[existingIndex].total) + total;
    } else {
      updatedStock = [newData, ...initstock];
    }

    setInitstock(updatedStock);
    axios
      .post("http://localhost:9000/initstock", newData)
      .then((res) => console.log(res))
      .catch((err) => console.log(err));

    setInit({ product: "", quantity: "", cost: "" });
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />
      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <header className="mb-2">
            <h1 className="text-3xl font-bold text-primary">Initial Stock Entry</h1>
            <p className="text-secondary mt-1">Manage and add products to your inventory.</p>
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
                Add Product
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="relative">
                  <Package size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="text"
                    name="product"
                    value={init.product}
                    onChange={handleChange}
                    placeholder="Product Name"
                    className="input-soft pl-10"
                  />
                </div>
                <div className="relative">
                  <Hash size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="text"
                    name="quantity"
                    value={init.quantity}
                    onChange={handleChange}
                    placeholder="Quantity"
                    className="input-soft pl-10"
                  />
                </div>
                <div className="relative">
                  <IndianRupee size={18} className="absolute left-3 top-3.5 text-secondary" />
                  <input
                    type="number"
                    name="cost"
                    value={init.cost}
                    onChange={handleChange}
                    placeholder="Cost per Unit"
                    className="input-soft pl-10"
                  />
                </div>
                <button type="submit" className="btn-primary mt-2 flex items-center justify-center gap-2">
                  <Plus size={18} />
                  Add to Inventory
                </button>
              </form>
            </motion.div>

            {/* Inventory Grid Section */}
            <div className="w-full lg:w-2/3 flex flex-col gap-4 pb-10">
              {initstock.length === 0 ? (
                <div className="soft-card p-10 text-center flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <Package size={32} />
                  </div>
                  <p className="text-secondary font-medium mt-2">No stock added yet</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {initstock.map((item, index) => (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.05, 0.5) }}
                      key={index}
                      className="soft-card p-5 group flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                            <Package size={18} />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-primary leading-tight capitalize">
                              {item.product}
                            </h3>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs font-bold inline-block">
                            Stock: {item.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-border/50 pt-4 flex justify-between items-end mt-auto">
                        <div>
                          <p className="text-xs text-secondary mb-1">Total Value</p>
                          <p className="font-bold text-accent text-lg">₹{item.total}</p>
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
}

export default Inits;