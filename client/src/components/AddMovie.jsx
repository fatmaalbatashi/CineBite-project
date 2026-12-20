
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Button, Container } from "reactstrap";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { insertMovie } from "../features/MovieSlice";
import './admin.css';
import Halflogo from "../assets/Halflogo.png";

export default function AddMovie() {

    const insertDispatcher = useDispatch();
    const navigate = useNavigate();

    return (
        <div className="admin-page">

            <div className="admin-header">

                <div className="admin-heading">

                    <Link to="/admin" className="back-arrow">
                        ←
                    </Link>

                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px"
                    }}>

                        <img
                            src={Halflogo}
                            alt="CineBite Logo"
                            style={{
                                width: "58px",
                                height: "41px",
                                objectFit: "contain"
                            }}
                        />

                        <h2 style={{ color: "#b8d1f3", margin: 0 }}>
                            Cine<span style={{ color: "#ff111a" }}>Bite</span>
                        </h2>

                    </div>

                </div>

                <Link to="/" className="logout-button">
                    Log out
                </Link>

            </div>

            <Container className="admin-content">

                <div className="admin-panel add-panel">

                    <h1>Add Movie</h1>

                    <p className="panel-subtitle">
                        Add a new movie to the system.
                    </p>

                    <Formik

                        initialValues={{
                            poster: "",
                            title: "",
                            genre: "",
                            rating: "",
                            description: "",
                            timing: "",
                            startDate: "",
                            endDate: ""
                        }}

                        validationSchema={yup.object({

                            poster: yup.string()
                                .url("Enter a valid poster URL")
                                .required("Movie poster is required"),

                            title: yup.string()
                                .required("Movie title is required"),

                            genre: yup.string()
                                .required("Genre is required"),

                            rating: yup.number()
                                .min(0, "Minimum rating is 0")
                                .max(10, "Maximum rating is 10")
                                .required("Rating is required"),

                            description: yup.string()
                                .required("Description is required"),

                            timing: yup.string()
                                .required("Screening times are required"),

                            startDate: yup.string()
                                .required("Start date is required"),

                            endDate: yup.string()
                                .required("End date is required")
                        })}

                        onSubmit={async (values, { resetForm, setSubmitting }) => {

                            if (values.endDate < values.startDate) {
                                alert("End date must be after start date");
                                setSubmitting(false);
                                return;
                            }

                            const newMovie = {
                                poster: values.poster,
                                title: values.title,
                                genre: values.genre,
                                rating: values.rating,
                                description: values.description,
                                timing: values.timing,
                                startDate: values.startDate,
                                endDate: values.endDate
                            };

                            const result = await insertDispatcher(
                                insertMovie(newMovie)
                            );

                            setSubmitting(false);

                            if (insertMovie.fulfilled.match(result)) {
                                resetForm();
                                navigate("/admin");
                            }
                            else {
                                alert(result.payload || "Could not add movie");
                            }
                        }}
                    >

                        {({ isSubmitting }) => (

                            <Form className="admin-form">

                                {/* Movie Poster */}

                                <div className="form-row">

                                    <label htmlFor="poster">
                                        Movie Poster *
                                    </label>

                                    <div>
                                        <Field
                                            id="poster"
                                            name="poster"
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter movie poster URL"
                                        />

                                        <ErrorMessage
                                            name="poster"
                                            className="form-error"
                                            component="p"
                                        />
                                    </div>

                                </div>

                                {/* Movie Title */}

                                <div className="form-row">

                                    <label htmlFor="title">Title *</label>

                                    <div>
                                        <Field
                                            id="title"
                                            name="title"
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter movie title"
                                        />

                                        <ErrorMessage
                                            name="title"
                                            className="form-error"
                                            component="p"
                                        />
                                    </div>

                                </div>

                                {/* Genre and Rating */}

                                <div className="form-row">

                                    <label htmlFor="genre">Genre *</label>

                                    <div className="genre-rating-fields">

                                        <div className="genre-field">

                                            <Field
                                                id="genre"
                                                name="genre"
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter movie genre"
                                            />

                                            <ErrorMessage
                                                name="genre"
                                                className="form-error"
                                                component="p"
                                            />

                                        </div>

                                        <label htmlFor="rating">Rating *</label>

                                        <div className="rating-field">

                                            <Field
                                                id="rating"
                                                name="rating"
                                                type="number"
                                                min="0"
                                                max="10"
                                                step="0.1"
                                                className="form-control"
                                                placeholder="Enter rating (0-10)"
                                            />

                                            <ErrorMessage
                                                name="rating"
                                                className="form-error"
                                                component="p"
                                            />

                                        </div>

                                    </div>

                                </div>

                                {/* Description */}

                                <div className="form-row">

                                    <label htmlFor="description">
                                        Description *
                                    </label>

                                    <div>
                                        <Field
                                            id="description"
                                            name="description"
                                            as="textarea"
                                            rows="4"
                                            className="form-control"
                                            placeholder="Enter movie description"
                                        />

                                        <ErrorMessage
                                            name="description"
                                            className="form-error"
                                            component="p"
                                        />
                                    </div>

                                </div>

                                {/* Timing */}

                                <div className="form-row">

                                    <label htmlFor="timing">Timing *</label>

                                    <div>
                                        <Field
                                            id="timing"
                                            name="timing"
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter screening times (e.g. 2:00 PM, 5:00 PM, 8:00 PM)"
                                        />

                                        <ErrorMessage
                                            name="timing"
                                            className="form-error"
                                            component="p"
                                        />
                                    </div>

                                </div>

                                {/* Dates */}

                                <div className="form-row">

                                    <label>Dates *</label>

                                    <div>

                                        <div className="date-fields">

                                            <Field
                                                name="startDate"
                                                type="date"
                                                aria-label="Start date"
                                                className="form-control"
                                            />

                                            <span>–</span>

                                            <Field
                                                name="endDate"
                                                type="date"
                                                aria-label="End date"
                                                className="form-control"
                                            />

                                        </div>

                                        <ErrorMessage
                                            name="startDate"
                                            className="form-error"
                                            component="p"
                                        />

                                        <ErrorMessage
                                            name="endDate"
                                            className="form-error"
                                            component="p"
                                        />

                                    </div>

                                </div>

                                {/* Buttons */}

                                <div className="admin-actions">

                                    <Link
                                        to="/admin"
                                        className="btn cancel-button"
                                    >
                                        Cancel
                                    </Link>

                                    <Button
                                        color="primary"
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? "Adding..." : "Add Movie"}
                                    </Button>

                                </div>

                            </Form>

                        )}

                    </Formik>

                </div>

            </Container>

        </div>
    );
}
