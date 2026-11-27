import {
  BsSearch,
  BsHouseDoorFill,
  BsFillPersonFill,
  BsCameraFill,
} from "react-icons/bs";
import "./NavBar.css";
//Hooks
import { useAuth } from "../../hooks/useAuth.js";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink, Link } from "react-router-dom";

//Redux
import { logout, reset } from "../../slices/authSlice.js";
const NavBar = () => {
  const { auth } = useAuth();
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logout());
    dispatch(reset());
    void navigate("/login");
  };
  return (
    <nav id="nav">
      <Link to="/">ReactGram</Link>
      <form id="search-form">
        <div className="input">
          <BsSearch />
          <input type="text" placeholder="Pesquisar" />
        </div>
      </form>
      <ul id="nav-links">
        {auth ? (
          <>
            <li>
              <NavLink to="/">
                <BsHouseDoorFill />
              </NavLink>
            </li>
            {user && (
              <li>
                <NavLink to={`/users/${user._id}`}>
                  <BsCameraFill />
                </NavLink>
              </li>
            )}
            <li>
              <NavLink to="/profile">
                <BsFillPersonFill />
              </NavLink>
            </li>
            <li>
              <span
                className="span-logout"
                onClick={handleLogout}
                role="button"
              >
                Sair
              </span>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/login">Entrar</NavLink>
            </li>
            <li>
              <NavLink to="/register">Cadastrar</NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default NavBar;
