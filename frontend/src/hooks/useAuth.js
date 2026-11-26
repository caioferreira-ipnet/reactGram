import { useSelector } from "react-redux";

export const useAuth = () => {
  const { user } = useSelector((state) => state.auth);

  const auth = Boolean(user);
  const loading = false;

  return { auth, loading };
};
