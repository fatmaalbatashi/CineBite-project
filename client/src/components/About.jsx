import {Button} from "reactstrap";
import {useNavigate} from "react-router-dom";
import {useDispatch} from "react-redux";
import {resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaArrowLeft} from "react-icons/fa";

const About=()=>{

    const navigate=useNavigate();
    const dispatch=useDispatch();

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    return(
        <div className="movies-page">

            <div className="movies-header">

                <button className="home-icon"
                    onClick={()=>navigate("/profile")}>
                    <FaArrowLeft/>
                </button>

                <Button color="danger"
                    className="movies-logout"
                    onClick={handleLogout}>
                    Log out
                </Button>

            </div>

            <div className="about-box">

                <h2>About Us</h2>

                <h4>CineBite</h4>

                <p>
                    CineBite is a web application that allows users
                    to browse movies, book tickets and find the
                    nearest cinema.
                </p>

                <h4>About the Developers</h4>

                <h5>Sarah</h5>

                <p>
                    Designed the user interfaces using Figma
                    and developed application pages.
                </p>

                <h5>Fatima</h5>

                <p>
                    Created the use case diagram using Visual Paradigm
                    and developed application pages.
                </p>

                <h4>Tools Used</h4>

                <ul>
                    <li>Figma</li>
                    <li>Visual Paradigm</li>
                    <li>Visual Studio Code</li>
                    <li>MongoDB</li>
                </ul>

                <h4>References</h4>

                <ul>
                    <li>CSSE4103 Course Materials</li>
                    <li>PostApp - Instructor Example</li>
                    <li>CSSE4103 Project Guidelines Handbook</li>
                </ul>

                <h4>AI Tools Used</h4>

                <p>
                    ChatGPT was used to assist with selected coding
                    tasks, explain code and help fix errors.
                </p>

            </div>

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

                <div className="nav-item nav-active"
                    onClick={()=>navigate("/profile")}>
                    <FaRegUser/>
                    Profile
                </div>

            </div>

        </div>
    )
}

export default About;