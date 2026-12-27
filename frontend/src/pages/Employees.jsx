
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, X, Users } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  department: "",
  designation: "",
  joiningDate: ""
};

export default function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/admin/employees");
      setEmployees(response.data);
    } catch (err) {
      setError("Unable to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
  };

  const openEditForm = (employee) => {
    setEditingId(employee.id);
    setForm({
      name: employee.name,
      email: employee.email,
      password: "",
      department: employee.department,
      designation: employee.designation,
      joiningDate: employee.joiningDate || ""
    });
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        const { password, ...updateData } = form;

        await api.put(
          `/admin/employees/${editingId}`,
          updateData
        );
      } else {
        await api.post("/admin/employees", form);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await fetchEmployees();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save employee. Check the details."
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/employees/${id}`);
      await fetchEmployees();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete employee. They may have assigned tasks."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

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
            Employee Management
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your organization's employees.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </header>

      {error && (
        <div className="mb-5 bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Employee table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

        <div className="p-5 border-b border-slate-200 flex items-center gap-3">
          <Users className="text-blue-600" />
          <div>
            <h2 className="font-bold text-slate-800">
              All Employees
            </h2>
            <p className="text-sm text-slate-500">
              {employees.length} employees registered
            </p>
          </div>
        </div>

        {loading ? (
          <p className="p-8 text-center text-slate-500">
            Loading employees...
          </p>
        ) : employees.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            No employees found. Add your first employee.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="p-4">Employee</th>
                  <th className="p-4">Employee Code</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Designation</th>
                  <th className="p-4">Joining Date</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">
                        {employee.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {employee.email}
                      </p>
                    </td>

                    <td className="p-4 text-sm">
                      {employee.employeeCode}
                    </td>

                    <td className="p-4 text-sm">
                      {employee.department}
                    </td>

                    <td className="p-4 text-sm">
                      {employee.designation}
                    </td>

                    <td className="p-4 text-sm">
                      {employee.joiningDate || "-"}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => openEditForm(employee)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Edit employee"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(employee.id)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete employee"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-bold">
                {editingId ? "Edit Employee" : "Add Employee"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-slate-500 hover:text-red-500"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">

              {[
                ["name", "Full Name", "text"],
                ["email", "Email Address", "email"],
                ...(!editingId ? [["password", "Temporary Password", "password"]] : []),
                ["department", "Department", "text"],
                ["designation", "Designation", "text"],
                ["joiningDate", "Joining Date", "date"]
              ].map(([name, label, type]) => (
                <div key={name}>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {label}
                  </label>

                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required={name !== "joiningDate"}
                    minLength={name === "password" ? 8 : undefined}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {editingId ? "Save Changes" : "Create Employee"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
