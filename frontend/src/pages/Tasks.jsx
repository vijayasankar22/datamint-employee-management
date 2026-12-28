
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Plus, ClipboardList, CalendarDays,
  User, X, History
} from "lucide-react";

const emptyForm = {
  title: "",
  description: "",
  assignedToId: "",
  priority: "MEDIUM",
  deadline: ""
};

export default function Tasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [taskResponse, employeeResponse] = await Promise.all([
        api.get("/admin/tasks"),
        api.get("/admin/employees")
      ]);

      setTasks(taskResponse.data);
      setEmployees(employeeResponse.data);
    } catch (err) {
      setError("Unable to load tasks or employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/admin/tasks", {
        ...form,
        assignedToId: Number(form.assignedToId)
      });

      setForm(emptyForm);
      setShowForm(false);
      await fetchData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create task. Please check the details."
      );
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      PENDING: "bg-amber-100 text-amber-700",
      IN_PROGRESS: "bg-blue-100 text-blue-700",
      COMPLETED: "bg-green-100 text-green-700"
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  };

  const getPriorityStyle = (priority) => {
    const styles = {
      HIGH: "text-red-600",
      MEDIUM: "text-amber-600",
      LOW: "text-green-600"
    };

    return styles[priority] || "text-slate-600";
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      {/* Header */}
      <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-3"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold text-slate-900">
            Task Management
          </h1>

          <p className="text-slate-500 mt-1">
            Assign tasks and monitor employee progress.
          </p>
        </div>

        <button
          onClick={() => {
            setForm(emptyForm);
            setError("");
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus size={18} />
          Assign Task
        </button>
      </header>

      {error && (
        <div className="mb-5 bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Task list */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

        <div className="p-5 border-b border-slate-200 flex items-center gap-3">
          <ClipboardList className="text-blue-600" />

          <div>
            <h2 className="font-bold text-slate-800">All Tasks</h2>
            <p className="text-sm text-slate-500">
              {tasks.length} tasks registered
            </p>
          </div>
        </div>

        {loading ? (
          <p className="p-8 text-center text-slate-500">
            Loading tasks...
          </p>
        ) : tasks.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            No tasks found. Assign your first task.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="p-4">Task</th>
                  <th className="p-4">Assigned Employee</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Deadline</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr
                    key={task.id}
                    onClick={() => navigate(`/task-history?taskId=${task.id}&taskTitle=${encodeURIComponent(task.title)}`)}
                    title="Click to view task history"
                    className="border-t border-slate-100 hover:bg-blue-50 cursor-pointer transition-colors"
                  >
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">
                        {task.title}
                      </p>
                      <p className="text-sm text-slate-500 max-w-xs truncate">
                        {task.description || "No description"}
                      </p>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <User size={16} className="text-slate-400" />
                        <span className="text-sm">
                          {task.assignedEmployeeName}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className={`font-semibold text-sm ${getPriorityStyle(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {task.deadline}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(task.status)}`}>
                          {task.status.replace("_", " ")}
                        </span>
                        <History size={16} className="text-blue-500" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Assign task modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-bold">Assign New Task</h2>

              <button onClick={() => setShowForm(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="p-5 space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Task Title
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2.5"
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full border rounded-lg px-3 py-2.5"
                  placeholder="Describe the task"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Assign To
                </label>
                <select
                  name="assignedToId"
                  value={form.assignedToId}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2.5"
                >
                  <option value="">Select employee</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} — {employee.employeeCode}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Priority
                </label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2.5"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Deadline
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2.5"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 rounded-lg border"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Assign Task
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
