import { api, requestConfig } from "../utils/config.js";

// Register an user
const register = async (data) => {
  const config = requestConfig("POST", data);

  try {
    const res = await fetch(api + "/users/register", config);
    const json = await res.json();

    if (json && !json.errors) {
      localStorage.setItem("user", JSON.stringify(json));
    }

    return json;
  } catch {
    return { errors: ["Erro de conexão com o servidor. Tente novamente."] };
  }
};

// Sign-in an user
const login = async (data) => {
  const config = requestConfig("POST", data);

  try {
    const res = await fetch(api + "/users/login", config);
    const json = await res.json();

    // Só salva no localStorage se não houver erros
    if (json && !json.errors) {
      localStorage.setItem("user", JSON.stringify(json));
    }

    return json;
  } catch {
    return { errors: ["Erro de conexão com o servidor. Tente novamente."] };
  }
};

// Logout an user
const logout = () => {
  localStorage.removeItem("user");
};

const authService = {
  register,
  logout,
  login,
};

export default authService;
