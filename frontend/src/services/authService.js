
import api from "./api";

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  const user = response.data;

  localStorage.setItem("token", user.token);
  localStorage.setItem("role", user.role);
  localStorage.setItem("user", JSON.stringify(user));

  return user;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
};