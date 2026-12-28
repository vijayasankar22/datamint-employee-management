import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, History, RefreshCw } from "lucide-react";
import api from "../services/api";

export default function TaskHistory() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get("taskId");
  const taskTitle = searchParams.get("taskTitle");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "ADMIN";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHistory = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get(taskId
        ? (isAdmin ? `/admin/tasks/${taskId}/history` : `/employee/tasks/${taskId}/history`)
        : (isAdmin ? "/admin/tasks/history" : "/employee/tasks/history"));
      setItems(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load task history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadHistory(); }, []);
  const formatDate = (value) => value ? new Date(value).toLocaleString() : "—";
  const statusClass = (value) => ({
    PENDING: "bg-amber-100 text-amber-700",
    IN_PROGRESS: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700"
  }[value] || "bg-slate-100 text-slate-700");

  return (
    <main className="min-h-screen bg-slate-100 p-5 md:p-10">
      <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <button onClick={() => navigate(isAdmin ? "/admin/dashboard" : "/employee/dashboard")} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-3">
            <ArrowLeft size={18} /> Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3"><History /> {taskId ? "Task History" : "Task History"}</h1>
          <p className="text-slate-500 mt-1">{taskId ? `Showing status changes for ${taskTitle || `Task #${taskId}`}.` : (isAdmin ? "Status changes across all employee tasks." : "Status changes made to your tasks.")}</p>
          {taskId && <button onClick={() => navigate("/task-history")} className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800">View all task history</button>}
        </div>
        <button onClick={loadHistory} className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 hover:bg-slate-50"><RefreshCw size={16} /> Refresh</button>
      </header>
      {loading ? <p className="text-slate-500">Loading task history...</p> :
       error ? <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div> :
       items.length === 0 ? <div className="rounded-xl border bg-white p-10 text-center text-slate-500">{taskId ? "No history has been recorded for this task yet." : "No task status changes have been recorded yet."}</div> :
       <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full text-left">
         <thead className="bg-slate-50 text-sm text-slate-500"><tr><th className="p-4">Task</th>{isAdmin && <th className="p-4">Changed By</th>}<th className="p-4">Previous Status</th><th className="p-4">New Status</th><th className="p-4">Date & Time</th></tr></thead>
         <tbody className="divide-y divide-slate-100">{items.map((entry) => <tr key={entry.id} className="hover:bg-slate-50">
           <td className="p-4"><p className="font-semibold text-slate-800">{entry.taskTitle}</p><p className="text-xs text-slate-400">Task #{entry.taskId}</p></td>
           {isAdmin && <td className="p-4 text-sm text-slate-600">{entry.changedByName}<br /><span className="text-xs text-slate-400">{entry.changedByEmail}</span></td>}
           <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(entry.oldStatus)}`}>{entry.oldStatus?.replace("_", " ") || "Created"}</span></td>
           <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(entry.newStatus)}`}>{entry.newStatus?.replace("_", " ")}</span></td>
           <td className="p-4 whitespace-nowrap text-sm text-slate-500">{formatDate(entry.changedAt)}</td>
         </tr>)}</tbody>
       </table></div></section>}
    </main>
  );
}
