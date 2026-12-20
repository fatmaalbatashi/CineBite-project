
import {useEffect,useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Spinner, Input } from "reactstrap";
import { getMovies } from "../features/MovieSlice";
import { resetStatus } from "../features/UserSlice";
import { FaFilm, FaListUl, FaMapMarkerAlt, FaRegUser, FaHome } from "react-icons/fa";

const Movies = () => {

    const { movies, isLoading } =
        useSelector((state) => state.movie);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(getMovies());
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(resetStatus());
        navigate("/");

    };
    const [search,setSearch]=useState("");
const [ratingFilter,setRatingFilter]=useState("all");

const filteredMovies=movies.filter((movie)=>{

    const match=movie.title.toLowerCase().includes(
        search.toLowerCase()
    );

    if(ratingFilter==="top"){
        return match && movie.rating>=8;
    }

    return match;
});

    return (
        <div className="movies-page">

            <div className="movies-header">

                <button
                    className="home-icon"
                    onClick={() => navigate("/home")}
                >
                    <FaHome />
                </button>
                <Input
                   type="search"
                   placeholder="Search movies..."
                   className="w-50"
                   value={search}
                   onChange={(e)=>setSearch(e.target.value)}
                />

                <Button
                    color="danger"
                    className="movies-logout"
                    onClick={handleLogout}
                >
                    Log out
                </Button>

            </div>

            <h2 className="movies-heading">
                Now Showing
            </h2>
            <div className="text-center text-white mb-3">

    <label className="me-4">

        <Input
            type="radio"
            name="rating"
            checked={ratingFilter==="all"}
            onChange={()=>setRatingFilter("all")}
        />

        {" "}All Movies

    </label>

    <label>

        <Input
            type="radio"
            name="rating"
            checked={ratingFilter==="top"}
            onChange={()=>setRatingFilter("top")}
        />

        {" "}Top Rated (8+)

    </label>

</div>

            <Container fluid className="movies-container">

                {isLoading && <Spinner />}

                <Row>

                    {filteredMovies.map((movie) => (
                        <Col
                            xs="6"
                            md="4"
                            lg="3"
                            key={movie._id}
                            className="mb-4"
                        >

                            <div className="movie-card">

                                <img
                                    src={movie.poster}
                                    alt={movie.title}
                                    className="available-movie-poster"
                                />

                                <h4>{movie.title}</h4>

                                <p className="movie-details">
                                    {movie.genre}
                                </p>

                                <div className="movie-rating">
                                    ★ {movie.rating}
                                </div>
                                 <Button color="primary" onClick={()=>navigate("/book-ticket",{state:{movie:movie}})}>
                                      Book Ticket
                                 </Button>

                            </div>

                        </Col>
                    ))}

                </Row>

            </Container>

            <div className="movies-navbar">

                <div
                    className="nav-item nav-active"
                    onClick={() => navigate("/movies")}
                >
                    <FaFilm />
                    Movies
                </div>

                <div
                    className="nav-item"
                    onClick={() => navigate("/bookings")}
                >
                    <FaListUl />
                    Bookings
                </div>

                <div
                    className="nav-item"
                    onClick={() => navigate("/location")}
                >
                    <FaMapMarkerAlt />
                    Location
                </div>

                <div
                    className="nav-item"
                    onClick={() => navigate("/profile")}
                >
                    <FaRegUser />
                    Profile
                </div>

            </div>

        </div>
    );
};

export default Movies;
