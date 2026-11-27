import { api, requestConfig } from "../utils/config.js";

const profile = async (data, token) => {
  const config = requestConfig("GET", data, token);
  try {
    const res = await fetch(api + "/users/profile", config).then((res) =>
      res.json(),
    );
    return res;
  } catch {
    return { errors: ["Erro de conexão com o servidor. Tente novamente."] };
  }
};

//Update user details
const updateProfile = async (data, token) => {
  const config = requestConfig("PUT", data, token, true);
  try {
    const res = await fetch(api + "/users/profile", config).then((res) =>
      res.json(),
    );
    return res;
  } catch (error) {
    return console.log(error);
  }
};

//Get user details
const getUserDetails = async (id) => {
  const config = requestConfig("GET");
  try {
    const res = await fetch(api + "/users/" + id, config).then((res) =>
      res.json(),
    );
    return res;
  } catch (error) {
    return console.log(error);
  }
};

const userService = {
  profile,
  updateProfile,
  getUserDetails,
};
export default userService;
