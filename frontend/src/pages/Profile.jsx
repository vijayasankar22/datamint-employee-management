import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import api from "../services/api";

export default function Profile() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [name, setName] = useState(storedUser.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [nameMessage, setNameMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const updateName = async (event) => {
    event.preventDefault();
    setNameError("");
    setNameMessage("");
    setSavingName(true);
    try {
      const response = await api.put("/profile/name", { name: name.trim() });
      const updatedUser = { ...storedUser, name: response.data.name };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setNameMessage("Your name has been updated.");
    } catch (error) {
      setNameError(error.response?.data?.message || "Unable to update your name.");
    } finally {
      setSavingName(false);
    }
  };

  const updatePassword = async (event) => {
    event.preventDefault();
    setPasswordError("");
    setPasswordMessage("");
    if (newPassword.length < 8) {
      setPasswordError("Your new password must contain at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }
    setSavingPassword(true);
    try {
      const response = await api.put("/profile/password", {
        currentPassword,
        newPassword,
        confirmPassword
      });
      setPasswordMessage(response.data.message || "Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setPasswordError(error.response?.data?.message || "Unable to update your password.");
    } finally {
      setSavingPassword(false);
    }
  };

  const passwordField = (label, value, setter, visible, toggle, autoComplete) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => setter(event.target.value)}
          required
          autoComplete={autoComplete}
          className="w-full border border-slate-300 rounded-lg px-3 py-2.5 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-0 top-0 h-full px-3 text-slate-500 hover:text-blue-600"
        >
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 md:px-8">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate("/employee/dashboard")}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="mb-8">
          <p className="text-sm text-slate-500">Employee Portal</p>
          <h1 className="text-3xl font-bold text-slate-900 mt-1">My Profile</h1>
          <p className="text-slate-500 mt-2">Manage your account details and password.</p>
        </div>

        <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-blue-50 text-blue-600"><UserRound size={22} /></div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Personal information</h2>
              <p className="text-sm text-slate-500">Update the name shown in Datamint.</p>
            </div>
          </div>
          <form onSubmit={updateName} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                minLength={2}
                maxLength={100}
                required
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {nameError && <p role="alert" className="text-sm text-red-600">{nameError}</p>}
            {nameMessage && <p role="status" className="text-sm text-green-600">{nameMessage}</p>}
            <button disabled={savingName} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-lg px-5 py-2.5">
              {savingName ? "Saving..." : "Update Name"}
            </button>
          </form>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-indigo-50 text-indigo-600"><LockKeyhole size={22} /></div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Change password</h2>
              <p className="text-sm text-slate-500">Confirm your current password before choosing a new one.</p>
            </div>
          </div>
          <form onSubmit={updatePassword} className="space-y-4">
            {passwordField("Current password", currentPassword, setCurrentPassword, showCurrent, () => setShowCurrent(!showCurrent), "current-password")}
            {passwordField("New password", newPassword, setNewPassword, showNew, () => setShowNew(!showNew), "new-password")}
            {passwordField("Confirm new password", confirmPassword, setConfirmPassword, showConfirm, () => setShowConfirm(!showConfirm), "new-password")}
            <p className="text-xs text-slate-500">Use at least 8 characters. Your password is stored securely using BCrypt hashing.</p>
            {passwordError && <p role="alert" className="text-sm text-red-600">{passwordError}</p>}
            {passwordMessage && <p role="status" className="text-sm text-green-600">{passwordMessage}</p>}
            <button disabled={savingPassword} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-lg px-5 py-2.5">
              {savingPassword ? "Updating..." : "Update Password"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
