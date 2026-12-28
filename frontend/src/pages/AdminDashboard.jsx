
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { logoutUser } from "../services/authService";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Clock,
  CheckCircle,
  LogOut,
  Menu
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/admin/dashboard");
        setStats(response.data);
      } catch (err) {
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const cards = [
    {
      title: "Total Employees",
      value: stats.totalEmployees,
      icon: Users,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Total Tasks",
      value: stats.totalTasks,
      icon: ClipboardList,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Pending Tasks",
      value: stats.pendingTasks,
      icon: Clock,
      color: "bg-amber-100 text-amber-600"
    },
    {
      title: "Completed Tasks",
      value: stats.completedTasks,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">Datamint</h1>
          <p className="text-slate-400 text-sm mt-1">
            Management Portal
          </p>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          <div className="flex items-center gap-3 bg-blue-600 p-3 rounded-lg">
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          <button
            onClick={() => navigate("/admin/employees")}
            className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-slate-800"
          >
            <Users size={20} />
            Employees
          </button>

          <button
            onClick={() => navigate("/admin/tasks")}
            className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-slate-800"
          >
            <ClipboardList size={20} />
            Tasks
          </button>
          <button
            onClick={() => navigate("/task-history")}
            className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-slate-800"
          >
            <Clock size={20} />
            Task History
          </button>
        </nav>

        <button
          onClick={handleLogout}
          className="m-4 p-3 flex items-center gap-3 rounded-lg hover:bg-red-600"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        <header className="flex justify-between items-center mb-10">
          <div>
            <p className="text-slate-500 text-sm">Overview</p>
            <h2 className="text-3xl font-bold text-slate-900">
              Admin Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-semibold text-slate-800">
                {user.name || "Administrator"}
              </p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>

            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              {(user.name || "A").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {loading ? (
          <p className="text-slate-500">Loading dashboard...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {cards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-slate-500">
                          {card.title}
                        </p>
                        <h3 className="text-3xl font-bold mt-2 text-slate-900">
                          {card.value}
                        </h3>
                      </div>

                      <div className={`p-3 rounded-xl ${card.color}`}>
                        <Icon size={24} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <section className="mt-8 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                Task Overview
              </h3>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Pending</span>
                    <span className="font-semibold">{stats.pendingTasks}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500"
                      style={{
                        width: `${stats.totalTasks ? stats.pendingTasks / stats.totalTasks * 100 : 0}%`
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">In Progress</span>
                    <span className="font-semibold">{stats.inProgressTasks}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500"
                      style={{
                        width: `${stats.totalTasks ? stats.inProgressTasks / stats.totalTasks * 100 : 0}%`
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Completed</span>
                    <span className="font-semibold">{stats.completedTasks}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{
                        width: `${stats.totalTasks ? stats.completedTasks / stats.totalTasks * 100 : 0}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
