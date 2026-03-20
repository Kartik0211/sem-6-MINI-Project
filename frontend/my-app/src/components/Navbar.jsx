import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  Archive, 
  ShoppingCart, 
  TrendingUp, 
  BarChart2, 
  FileText, 
  Activity, 
  BrainCircuit 
} from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Initial Stock", path: "/inits", icon: Package },
    { name: "Remaining Stock", path: "/rems", icon: Archive },
    { name: "Sales", path: "/sales", icon: ShoppingCart },
    { name: "Trends", path: "/trends", icon: TrendingUp },
    { name: "Analysis", path: "/analysis", icon: BarChart2 },
    { name: "Pdf", path: "/pdf", icon: FileText },
    { name: "Behaviour", path: "/behaviour", icon: Activity },
    { name: "Prediction", path: "/prediction", icon: BrainCircuit },
  ];

  return (
    <nav className="w-64 bg-card border-r border-border h-screen flex flex-col p-4 shadow-sm z-10 sticky top-0 shrink-0">
      <div className="mb-8 mt-4 px-2">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-primary">
            <Package size={20} className="stroke-[2.5px]" />
          </div>
          Siminn
        </h1>
        <p className="text-xs text-secondary mt-1 ml-10">Inventory Management</p>
      </div>
      
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto pr-2 custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-primary text-white shadow-soft font-medium' : 'text-secondary hover:bg-gray-50 hover:text-primary'}`}
            >
              <Icon size={20} className={isActive ? 'text-accent stroke-[2.5px]' : ''} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}