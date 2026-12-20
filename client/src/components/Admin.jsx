
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Table } from "reactstrap";
import { Link } from "react-router-dom";
import { deleteMovie, getMovies } from "../features/MovieSlice";
import { resetStatus, getUsers } from "../features/UserSlice";
import Halflogo from "../assets/Halflogo.png";
import EditMovie from "./EditMovie";
import ManageCinemas from "./ManageCinemas";

export default function Admin() {

    const myMovies = useSelector((state) => state.movie.movies);
    const users = useSelector((state) => state.user.users);
    const { isLoading, isError, message } = useSelector((state) => state.movie);

    const deleteDispatcher = useDispatch();

    useEffect(() => {
        deleteDispatcher(getMovies());
        deleteDispatcher(getUsers());
    }, [deleteDispatcher]);

    const handleDelete = (mCode) => {
        if (window.confirm("Are you sure to delete this movie?") == true)
            deleteDispatcher(deleteMovie(mCode));
    }

    const headingStyle = {
        fontSize: "28px",
        fontWeight: "bold",
        color: "white"
    };

    const textStyle = {
        color: "#aaaaaa",
        fontSize: "15px"
    };

    const tableStyle = {
        backgroundColor: "#24242e",
        color: "white",
        padding: "15px",
        borderBottom: "1px solid #444"
    };

    const tableHeading = {
        backgroundColor: "#30303b",
        color: "white",
        padding: "15px"
    };

    return (
        <div style={{
            backgroundColor: "#121218",
            minHeight: "100vh",
            color: "white"
        }}>

            {/* Header */}
            <div style={{
                backgroundColor: "#202028",
                padding: "20px 6%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px"
                }}>
                    <img
                        src={Halflogo}
                        alt="CineBite Logo"
                        style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "contain"
                        }}
                    />

                    <h2 style={{ color: "#b8d1f3", margin: 0 }}>
                        Cine<span style={{ color: "#ff111a" }}>Bite</span>
                    </h2>
                </div>

                <Link
                    to="/"
                    onClick={() => deleteDispatcher(resetStatus())}
                    className="logout-button"
                >
                    Log out
                </Link>
            </div>

            <Container fluid style={{ padding: "40px 6%" }}>

                {/* Manage Movies */}
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "25px"
                }}>
                    <div>
                        <h2 style={headingStyle}>Manage Movies</h2>
                        <p style={textStyle}>
                            Add or remove movies from the system.
                        </p>
                    </div>

                    <Link
                        to="/admin/add-movie"
                        className="btn btn-primary"
                        style={{ padding: "10px 20px" }}
                    >
                        + Add Movie
                    </Link>
                </div>

                {isError && (
                    <p className="text-danger">{message}</p>
                )}

                {isLoading && <p>Loading movies...</p>}

                {/* Movies Table */}
                <div className="table-responsive">
                    <Table style={{ marginBottom: "40px" }}>
                        <thead>
                            <tr>
                                <th style={tableHeading}>Poster</th>
                                <th style={tableHeading}>Title</th>
                                <th style={tableHeading}>Description</th>
                                <th style={tableHeading}>Timing</th>
                                <th style={tableHeading}>Dates</th>
                                <th style={tableHeading}>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {myMovies.map((movie) => {
                                return (
                                    <tr key={movie._id}>
                                        <td style={tableStyle}>
                                            <img
                                                src={movie.poster}
                                                width="60"
                                                alt={movie.title}
                                            />
                                        </td>

                                        <td style={tableStyle}>
                                            {movie.title}
                                        </td>

                                        <td style={tableStyle}>
                                            {movie.description}
                                        </td>

                                        <td style={tableStyle}>
                                            {movie.timing}
                                        </td>

                                        <td style={tableStyle}>
                                            {movie.startDate} - {movie.endDate}
                                        </td>

                                        <td style={tableStyle}>
                                        <EditMovie movie={movie}/>
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => handleDelete(movie._id)}
                                            >
                                                Del
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {myMovies.length === 0 && (
                                <tr>
                                    <td colSpan="6" style={tableStyle}>
                                        No movies added yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>

                {/* Registered Users */}
                <div style={{ marginTop: "40px" }}>
                    <h2 style={headingStyle}>Registered Users</h2>

                    <p style={textStyle}>
                        View all registered users in the system.
                    </p>

                    <div className="table-responsive">
                        <Table>
                            <thead>
                                <tr>
                                    <th style={tableHeading}>Email</th>
                                    <th style={tableHeading}>Phone Number</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((user) => {
                                    return (
                                        <tr key={user._id}>
                                            <td style={tableStyle}>
                                                {user.email}
                                            </td>

                                            <td style={tableStyle}>
                                                {user.phone}
                                            </td>
                                        </tr>
                                    );
                                })}

                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan="2" style={tableStyle}>
                                            No registered users found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </div>
                </div>
                <ManageCinemas/>

            </Container>
        </div>
    );
}
