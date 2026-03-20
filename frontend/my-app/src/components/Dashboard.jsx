import { useState, useEffect, useContext } from "react";
import Navbar from "./Navbar";
import { ShopContext, UserContext } from "./AppContext";
import axios from "axios";
import { Store, UserCircle } from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = () => {
  const [details, setDetails] = useState([]);
  const { user } = useContext(UserContext);

  useEffect(() => {
    if (!user) return;
    axios
      .get(`http://localhost:9000/details?user=${user}`)
      .then((res) => {
        setDetails(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [user]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Navbar />

      <main className="flex-1 p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <header className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
              <p className="text-secondary mt-1">Overview of your registered shops</p>
            </div>
            <div className="flex items-center gap-3 bg-white px-4 py-2 border border-border rounded-full shadow-sm">
              <UserCircle size={24} className="text-accent" />
              <span className="font-semibold text-primary">{user || "Vendor"}</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {details.length === 0 ? (
              <div className="col-span-full soft-card p-10 text-center flex flex-col items-center gap-3">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                  <Store size={32} />
                </div>
                <p className="text-secondary font-medium mt-2">No shops registered yet.</p>
              </div>
            ) : (
              details.map((item, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={index}
                  className="soft-card p-6 flex flex-col gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 mb-2">
                    <Store size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-primary">{item.shop}</h3>
                    <p className="text-secondary mt-2 line-clamp-3">{item.detail}</p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;