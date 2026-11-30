import "./Photo.css";
import { uploads } from "../../utils/config.js";
import Message from "../../components/Message/Message.jsx";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getPhotoById } from "../../slices/photoSlice.js";
import PhotoItem from "../../components/Photo/PhotoItem.jsx";
const Photo = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { photo, loading, error, message } = useSelector(
    (state) => state.photo,
  );
  useEffect(() => {
    dispatch(getPhotoById(id));
  }, [dispatch, id]);
  if (loading) {
    return <p>Carregando...</p>;
  }
  return (
    <div id="photo">
      <PhotoItem photo={photo} />
    </div>
  );
};

export default Photo;
