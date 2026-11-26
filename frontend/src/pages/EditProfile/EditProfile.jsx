import "./EditProfile.css";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { profile } from "../../slices/userSlice.js";
import EditProfileForm from "./EditProfileForm.jsx";

const EditProfile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(profile());
  }, [dispatch]);

  if (!user || Object.keys(user).length === 0) {
    return <p>Carregando...</p>;
  }

  return <EditProfileForm key={user._id} user={user} />;
};

export default EditProfile;
