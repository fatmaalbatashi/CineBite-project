import { Button } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { resetStatus } from "../features/UserSlice";
import HomeBackground from "../assets/HomeBackground.png";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser} from "react-icons/fa";

const Home = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(resetStatus());
        navigate("/", { replace: true });
    };

    return (
        <div
            className="home-page"
            style={{ backgroundImage: `url(${HomeBackground})` }}
        >

            <Button
                color="danger"
                className="home-logout"
                onClick={handleLogout}
            >
                Log out
            </Button>

            <Button
                color="primary"
                className="book-tickets"
                onClick={() => navigate("/movies")}
            >
                Book Tickets
            </Button>

            {/* Bottom Navigation Bar */}

            <div className="movies-navbar">

                <div className="nav-item"
                    onClick={()=>navigate("/movies")}>
                    <FaFilm/>
                    Movies
                </div>

                <div className="nav-item"
                    onClick={()=>navigate("/bookings")}>
                    <FaListUl/>
                    Bookings
                </div>

                <div className="nav-item"
                    onClick={()=>navigate("/location")}>
                    <FaMapMarkerAlt/>
                    Location
                </div>

                <div className="nav-item"
                    onClick={()=>navigate("/profile")}>
                    <FaRegUser/>
                    Profile
                </div>

            </div>

        </div>
    );
};

export default Home;