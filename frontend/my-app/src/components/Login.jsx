import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, UserCircle, Store } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-background items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-300/20 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="soft-card p-10 w-full max-w-md relative z-10 flex flex-col items-center text-center"
      >
        <div className="w-20 h-20 bg-primary text-white rounded-[24px] flex items-center justify-center mb-6 shadow-xl shadow-primary/30">
          <Store size={40} />
        </div>
        
        <h1 className="text-3xl font-black text-primary tracking-tight mb-2">InventoryOS</h1>
        <p className="text-secondary font-medium mb-10">Sign in or create an account to start managing your shop.</p>

        <div className="w-full flex flex-col gap-4">
          <button 
            type="button" 
            onClick={() => navigate("/existing")} 
            className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-primary text-white font-bold rounded-xl shadow-[0_10px_20px_rgba(31,41,55,0.15)] hover:shadow-[0_15px_30px_rgba(31,41,55,0.25)] hover:-translate-y-1 transition-all duration-300"
          >
            <UserCircle size={20} />
            Existing Vendor
          </button>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-border"></div>
            <span className="flex-shrink-0 mx-4 text-secondary text-sm font-medium">or</span>
            <div className="flex-grow border-t border-border"></div>
          </div>

          <button 
            type="button" 
            onClick={() => navigate("/new")} 
            className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-white text-primary border border-border font-bold rounded-xl shadow-sm hover:border-gray-300 hover:shadow-md transition-all duration-300"
          >
            <UserPlus size={20} />
            Create Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;