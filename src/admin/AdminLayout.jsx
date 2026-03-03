// src/admin/AdminLayout.jsx
import { Link, Outlet, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, FileText, Tag, MessageCircle, 
  Users, Settings, LogOut, Menu, X 
} from "lucide-react";
import { useState } from "react";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: FileText, label: "Posts Manager", path: "/admin/posts" },
    { icon: Tag, label: "Categories", path: "/admin/categories" },
    { icon: MessageCircle, label: "Comments", path: "/admin/comments" },
    { icon: Users, label: "Authors", path: "/admin/authors" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220] flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white dark:bg-[#0B1220] border-r border-[#94A3B8]/20 transition-all duration-300`}>
        <div className="p-4 flex justify-between items-center border-b border-[#94A3B8]/20">
          {sidebarOpen ? (
            <h1 className="text-xl font-bold text-[#0E7490]">AfriStack Admin</h1>
          ) : (
            <h1 className="text-xl font-bold text-[#0E7490]">A</h1>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#0E7490]/10 transition-colors mb-1"
            >
              <item.icon className="h-5 w-5 text-[#0E7490]" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors mt-4"
          >
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
