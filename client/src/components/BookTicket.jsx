import {useState} from "react";
import {Formik,Form,Field} from "formik";
import {Button,FormGroup,Label,Alert,Modal,ModalBody} from "reactstrap";
import {useSelector,useDispatch} from "react-redux";
import {useLocation,useNavigate} from "react-router-dom";
import {addBooking,resetBookingStatus} from "../features/BookingSlice";
import {resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaHome,FaArrowLeft,FaCheckCircle} from "react-icons/fa";

const BookTicket=()=>{

    const location=useLocation();
    const navigate=useNavigate();
    const dispatch=useDispatch();

    const movie=location.state?.movie;
    const booking=location.state?.booking;
    const items=location.state?.items||[];

    const user=useSelector((state)=>state.user.user);

    const [modal,setModal]=useState(false);
    const [optionModal,setOptionModal]=useState(false);
    const [bookingData,setBookingData]=useState(null);
    const [totalPrice,setTotalPrice]=useState(0);

    const {isLoading,isError,message}=useSelector(
        (state)=>state.booking
    );

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const handleBooking=(values)=>{

        dispatch(resetBookingStatus());

        setBookingData(values);
        setOptionModal(true);
    }

    const handleRefreshments=()=>{

        navigate("/refreshments",{
            state:{
                booking:bookingData,
                movie:movie,
                items:items
            }
        });
    }

    const handleSkip=async()=>{

        dispatch(resetBookingStatus());

        const bdata={
            ...bookingData,
            refreshments:[]
        };

        const result=await dispatch(addBooking(bdata));

        if(addBooking.fulfilled.match(result)){
            setTotalPrice(result.payload.booking.totalPrice);
            setOptionModal(false);
            setModal(true);
        }
    }

    if(!movie){
        return <Button onClick={()=>navigate("/movies")}>Back to Movies</Button>
    }

    if(!user.email){
        return <Button onClick={()=>navigate("/")}>Please Login</Button>
    }

    return(
        <div className="movies-page">

            <div className="movies-header">

                <div>
                    <button className="home-icon"
                        onClick={()=>navigate("/home")}>
                        <FaHome/>
                    </button>

                    <button className="home-icon"
                        onClick={()=>navigate("/movies")}>
                        <FaArrowLeft/>
                    </button>
                </div>

                <Button color="danger"
                    className="movies-logout"
                    onClick={handleLogout}>
                    Log out
                </Button>

            </div>

            <div className="booking-box">

                <img
                    src={movie.poster}
                    alt={movie.title}
                    className="booking-poster"
                />

                <div className="d-flex justify-content-between">
                    <h4>{movie.title}</h4>

                    <div className="movie-rating">
                        ★ {movie.rating}
                    </div>
                </div>

                <p>{movie.genre}</p>

                <p className="mb-3">{movie.description}</p>

                <Formik
                    initialValues={{
                        email:user.email,
                        movieId:movie._id,
                        ticketType:booking?.ticketType||"Standard",
                        timing:booking?.timing||"",
                        bookingDate:booking?.bookingDate||"",
                        tickets:booking?.tickets||1
                    }}
                    onSubmit={handleBooking}
                >
                    {({values})=>(
                        <Form>

                            {isError&&<Alert color="danger">{message}</Alert>}

                            <FormGroup>

                                <Label>Select Ticket Type</Label>

                                <div>
                                    <Label>
                                        <Field
                                            type="radio"
                                            name="ticketType"
                                            value="Standard"
                                            className="me-2"
                                        />
                                        Standard - OMR 3.000
                                    </Label>
                                </div>

                                <div>
                                    <Label>
                                        <Field
                                            type="radio"
                                            name="ticketType"
                                            value="Pro"
                                            className="me-2"
                                        />
                                        Pro (Recliner Seat) - OMR 4.500
                                    </Label>
                                </div>

                            </FormGroup>

                            <FormGroup>
                                <Label>Screening Time</Label>

                                <Field name="timing" as="select" className="form-control" required>
                                    <option value="">Select Time</option>

                                    {movie.timing.split(",").map((time)=>(
                                        <option key={time} value={time.trim()}>
                                            {time.trim()}
                                        </option>
                                    ))}
                                </Field>
                            </FormGroup>

                            <FormGroup>
                                <Label>Booking Date</Label>

                                <Field
                                    name="bookingDate"
                                    type="date"
                                    min={movie.startDate}
                                    max={movie.endDate}
                                    className="form-control"
                                    required
                                />
                            </FormGroup>

                            <FormGroup>
                                <Label>Number of Tickets</Label>

                                <Field
                                    name="tickets"
                                    type="number"
                                    min="1"
                                    className="form-control"
                                    required
                                />
                            </FormGroup>

                            <h5>
                                Total Price: {values.tickets*(values.ticketType==="Pro"?4.5:3)} OMR
                            </h5>

                            <Button color="primary" type="submit" disabled={isLoading}>
                                Confirm Booking
                            </Button>

                            <Button
                                color="secondary"
                                className="ms-2"
                                onClick={()=>navigate("/movies")}
                            >
                                Cancel
                            </Button>

                        </Form>
                    )}
                </Formik>

            </div>

            <Modal
                isOpen={optionModal}
                toggle={()=>{
                    if(!isLoading){
                        setOptionModal(false);
                    }
                }}
                centered
                className="confirmation-modal"
            >

                <ModalBody className="text-center">

                    <div className="refreshment-popup-icon">
                        🍿🥤
                    </div>

                    <h4 className="my-4">
                        Would you like to buy refreshments?
                    </h4>

                    {isError&&<Alert color="danger">{message}</Alert>}

                    <Button color="primary"
                        onClick={handleRefreshments}
                        disabled={isLoading}>
                        Yes, Buy Refreshments
                    </Button>

                    <Button color="secondary"
                        className="refreshment-skip mt-3 w-100"
                        onClick={handleSkip}
                        disabled={isLoading}>
                        Skip
                    </Button>

                </ModalBody>

            </Modal>

            <Modal
                isOpen={modal}
                centered
                backdrop="static"
                keyboard={false}
                className="confirmation-modal"
            >

                <ModalBody className="text-center">

                    <FaCheckCircle className="confirmation-icon"/>

                    <h4>Booking Confirmed!</h4>

                    <p className="my-4">
                        Your movie tickets have been booked successfully.
                    </p>

                    <div className="d-flex justify-content-between mb-4">
                        <h5>Total Price</h5>
                        <h5>OMR {totalPrice.toFixed(3)}</h5>
                    </div>

                    <Button
                        color="primary"
                        onClick={()=>navigate("/home")}
                    >
                        Back to Home
                    </Button>

                </ModalBody>

            </Modal>

            <div className="movies-navbar">

                <div className="nav-item nav-active"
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
    )
}

export default BookTicket;