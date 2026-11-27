import "./Profile.css";
import { uploads } from "../../utils/config.js";
import Message from "../../components/Message/Message.jsx";
import { BsFillEyeFill, BsPencilFill, BsXLg } from "react-icons/bs";
import { useState, useEffectEvent, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getUserDetails } from "../../slices/userSlice.js";
import {
  publishPhoto,
  resetMessage,
  getUserPhotos,
} from "../../slices/photoSlice.js";
const Profile = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.user);
  const { user: userAuth } = useSelector((state) => state.auth);
  const {
    photos,
    loading: loadingPhoto,
    message: messagePhoto,
    error: errorPhoto,
  } = useSelector((state) => state.photo);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const newPhotoForm = useRef();
  const editPhotoForm = useRef();

  useEffect(() => {
    dispatch(getUserPhotos(id));
    dispatch(getUserDetails(id));
  }, [dispatch, id]);
  if (loading) {
    return <p>Carregando...</p>;
  }
  //Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const photoData = {
      title,
      image,
    };
    const formData = new FormData();
    Object.keys(photoData).forEach((key) =>
      formData.append(key, photoData[key]),
    );
    dispatch(publishPhoto(formData));
    setTitle("");
    setTimeout(() => {
      dispatch(resetMessage());
    }, 2000);
  };
  const handleFile = (e) => {
    e.preventDefault();
    const image = e.target.files[0];
    setImage(image);
  };
  return (
    <div id="profile">
      <div className="profile-header">
        {user.profileImage && (
          <img src={`${uploads}/users/${user.profileImage}`} alt={user.name} />
        )}
      </div>
      <div className="profile-description">
        <h2>{user.name}</h2>
        <p>{user.bio}</p>
      </div>
      {id === userAuth._id && (
        <div className="new-photo" ref={newPhotoForm}>
          <h3>Compartilhe algum momento seu: </h3>
          <form onSubmit={handleSubmit}>
            <label>
              <span>Título para a foto:</span>
              <input
                type="text"
                placeholder="Insira um título"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              />
            </label>
            <label>
              <span>Imagem:</span>
              <input type="file" onChange={handleFile} />{" "}
            </label>
            {!loadingPhoto && <input type="submit" value="Postar" />}
            {loadingPhoto && (
              <input type="submit" value="Aguarde..." disabled />
            )}
            {errorPhoto && <Message msg={errorPhoto} type="error" />}
            {messagePhoto && <Message msg={messagePhoto} type="success" />}
          </form>
        </div>
      )}
      <div className="user-photos">
        <h2>Fotos publicadas</h2>
        <div className="photos-container">
          {photos?.map((photo) => (
            <div className="photo" key={photo._id}>
              {photo.image && (
                <img
                  src={`${uploads}/photos/${photo.image}`}
                  alt={photo.title}
                />
              )}
              {id === userAuth._id ? (
                <p>Actions</p>
              ) : (
                <Link className="btn" to={`/photos/${photo._id}`}>
                  Ver
                </Link>
              )}

              {photos.length === 0 && <p>Ainda não há fotos publicadas</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
