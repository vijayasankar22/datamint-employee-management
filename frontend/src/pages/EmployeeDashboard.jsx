
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { logoutUser } from "../services/authService";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle,
  LogOut,
  PlayCircle,
  UserRound,
  History
} from "lucide-react";

export default function EmployeeDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchDashboard = async () => {
    try {
      const [dashboardResponse, tasksResponse] = await Promise.all([
        api.get("/employee/dashboard"),
        api.get("/employee/tasks/my-tasks")
      ]);

      setStats(dashboardResponse.data);
      setTasks(tasksResponse.data);

    } catch (err) {
      setError("Unable to load your dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const updateStatus = async (taskId, status) => {
    try {
      await api.patch(`/employee/tasks/${taskId}/status`, { status });
      await fetchDashboard();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update task status."
      );
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const cards = [
    {
      title: "My Tasks",
      value: stats.totalTasks,
      icon: ClipboardList,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Pending",
      value: stats.pendingTasks,
      icon: Clock,
      color: "bg-amber-100 text-amber-600"
    },
    {
      title: "In Progress",
      value: stats.inProgressTasks,
      icon: PlayCircle,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Completed",
      value: stats.completedTasks,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600"
    }
  ];

  const statusStyle = {
    PENDING: "bg-amber-100 text-amber-700",
    IN_PROGRESS: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700"
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">Datamint</h1>
          <p className="text-slate-400 text-sm mt-1">
            Employee Portal
          </p>
        </div>

        <nav className="p-4 flex-1">
          <div className="flex items-center gap-3 bg-blue-600 p-3 rounded-lg">
            <LayoutDashboard size={20} />
            My Dashboard
          </div>
          <button
            onClick={() => navigate("/task-history")}
            className="mt-2 flex items-center gap-3 p-3 w-full rounded-lg hover:bg-slate-800"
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

      {/* Main content */}
      <main className="flex-1 p-6 md:p-10">

        <header className="flex justify-between items-center mb-10">
          <div>
            <p className="text-slate-500 text-sm">
              Employee Overview
            </p>
            <h2 className="text-3xl font-bold text-slate-900">
              My Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
            <p className="font-semibold text-slate-800">
              {user.name || "Employee"}
            </p>
            <p className="text-xs text-slate-500">Employee</p>
            </div>
            <button
              onClick={() => navigate("/employee/profile")}
              className="flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 shadow-sm"
            >
              <UserRound size={17} /> My Profile
            </button>
          </div>
        </header>

        {loading ? (
          <p className="text-slate-500">Loading dashboard...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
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
                        <h3 className="text-3xl font-bold mt-2">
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

            {/* Tasks */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="p-5 border-b">
                <h3 className="text-lg font-bold text-slate-800">
                  My Assigned Tasks
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  View and update your assigned work.
                </p>
              </div>

              {tasks.length === 0 ? (
                <p className="p-8 text-center text-slate-500">
                  No tasks assigned yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => navigate(`/task-history?taskId=${task.id}&taskTitle=${encodeURIComponent(task.title)}`)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") navigate(`/task-history?taskId=${task.id}&taskTitle=${encodeURIComponent(task.title)}`); }}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800">
                          {task.title}
                        </h4>

                        <p className="text-sm text-slate-500 mt-1">
                          {task.description}
                        </p>

                        <p className="text-xs text-slate-500 mt-2">
                          Priority: {task.priority} · Deadline: {task.deadline}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-xs text-blue-600 flex items-center gap-1"><History size={14} /> View history</span>\n                        <span className="text-xs text-blue-600 flex items-center gap-1"><History size={14} /> History</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[task.status] || ""}`}>
                          {task.status.replace("_", " ")}
                        </span>

                        {task.status !== "COMPLETED" && (
                          <select
                            value={task.status}
                            onClick={(event) => event.stopPropagation()}
                            onChange={(e) =>
                              updateStatus(task.id, e.target.value)
                            }
                            className="border rounded-lg px-3 py-2 text-sm"
                          >
                            <option value="PENDING">Pending</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="COMPLETED">Completed</option>
                          </select>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
