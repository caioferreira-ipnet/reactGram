import "./Photo.css";
import { uploads } from "../../utils/config.js";
import Message from "../../components/Message/Message.jsx";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getPhotoById, like, comment } from "../../slices/photoSlice.js";
import PhotoItem from "../../components/Photo/PhotoItem.jsx";
import LikeContainer from "../../components/Likes/LikeContainer.jsx";
import { useResetComponentMessage } from "../../hooks/useResetComponentMessage.js";
const Photo = () => {
  const { id } = useParams();
  const [commentText, setCommentText] = useState("");
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const resetMessage = useResetComponentMessage(dispatch);
  const { photo, loading, error, message } = useSelector(
    (state) => state.photo,
  );
  useEffect(() => {
    dispatch(getPhotoById(id));
  }, [dispatch, id]);
  if (loading) {
    return <p>Carregando...</p>;
  }
  const handleComment = (e) => {
    e.preventDefault();
    const commentData = {
      comment: commentText,
      id: photo._id,
    };
    dispatch(comment(commentData));
    setCommentText("");
    resetMessage();
  };
  const handleLike = () => {
    dispatch(like(id));
    resetMessage();
  };
  return (
    <div id="photo">
      <PhotoItem photo={photo} />
      <LikeContainer photo={photo} user={user} handleLike={handleLike} />
      <div className="message-container">
        {error && <Message msg={error} type="error" />}
        {message && <Message msg={message} type="success" />}
      </div>
      <div className="comments">
        {photo.comments && (
          <>
            <h3>Comentários: ({photo.comments.length})</h3>
            <form onSubmit={handleComment}>
              <input
                type="text"
                placeholder="Insira seu comentário"
                onChange={(e) => setCommentText(e.target.value)}
                value={commentText || ""}
              />
              <input type="submit" value="Enviar" />
            </form>
            {photo.comments.length === 0 && <p>Não há comentários</p>}
            {photo.comments.map((comment) => (
              <div className="comment" key={comment.comment}>
                <div className="author">
                  {comment.userImage && (
                    <img
                      src={`${uploads}/users/${comment.userImage}`}
                      alt={comment.userName}
                    />
                  )}
                  <Link to={`${uploads}/users/${comment.userId}`}>
                    <p>{comment.userName}</p>
                  </Link>
                </div>
                <p>{comment.comment}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Photo;
