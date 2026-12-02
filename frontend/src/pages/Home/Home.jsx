import LikeContainer from "../../components/Likes/LikeContainer";
import PhotoItem from "../../components/Photo/PhotoItem";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useResetComponentMessage } from "../../hooks/useResetComponentMessage";
import { getAllPhotos, like } from "../../slices/photoSlice";
import "./Home.css";
const Home = () => {
  const dispatch = useDispatch();
  const resetMessage = useResetComponentMessage(dispatch);
  const { user } = useSelector((state) => state.auth);
  const { photos, loading } = useSelector((state) => state.photo);
  useEffect(() => {
    dispatch(getAllPhotos());
  }, [dispatch]);
  const handleLike = (photo) => {
    dispatch(like(photo._id));
    resetMessage();
  };
  if (loading) {
    <p>Carregando...</p>;
  }
  return (
    <div id="home">
      {photos?.map((photo) => (
        <div key={photo._id}>
          <PhotoItem photo={photo} />
          <LikeContainer photo={photo} user={user} handleLike={handleLike} />
          <Link className="btn" to={`/photos/${photo._id}`}>
            Ver mais
          </Link>
        </div>
      ))}
      {photos?.length === 0 && (
        <h2 className="no-photos">
          Ainda não há fotos publicadas,{" "}
          <Link to={`/users/${user._id}`}>Clique aqui</Link>
        </h2>
      )}
    </div>
  );
};

export default Home;
