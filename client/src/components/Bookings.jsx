import {useEffect,useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {Button,Modal,ModalHeader,ModalBody,ModalFooter,Input,Label,Alert,Spinner} from "reactstrap";
import {getBookings,updateBooking,deleteBooking,resetBookingStatus} from "../features/BookingSlice";
import {resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaArrowLeft} from "react-icons/fa";

const Bookings=()=>{

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const user=useSelector((state)=>state.user.user);

    const {bookings,isLoading,isError,message}=useSelector(
        (state)=>state.booking
    );

    const [modal,setModal]=useState(false);
    const [bookingId,setBookingId]=useState("");
    const [tickets,setTickets]=useState(1);
    const [ticketType,setTicketType]=useState("Standard");
    const [refreshmentsTotal,setRefreshmentsTotal]=useState(0);

    useEffect(()=>{
        if(user.email){
            dispatch(getBookings(user.email));
        }
    },[dispatch,user.email]);

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const toggle=()=>{
        setModal(!modal);
    }

    const handleEdit=(booking)=>{
        dispatch(resetBookingStatus());
        setBookingId(booking._id);
        setTickets(booking.tickets);
        setTicketType(booking.ticketType||"Standard");
        setRefreshmentsTotal(booking.refreshmentsTotal||0);
        setModal(true);
    }

    const handleUpdate=async()=>{

        const bdata={
            _id:bookingId,
            tickets:tickets
        };

        const result=await dispatch(updateBooking(bdata));

        if(updateBooking.fulfilled.match(result)){
            toggle();
        }
    }

    const handleDelete=(bid)=>{
        if(window.confirm("Are you sure to cancel this booking?")==true)
            dispatch(deleteBooking(bid));
    }

    if(!user.email){
        return <Button onClick={()=>navigate("/")}>Please Login</Button>
    }

    return(
        <div className="movies-page">

            <div className="movies-header">

                <button className="home-icon"
                    onClick={()=>navigate("/movies")}>
                    <FaArrowLeft/>
                </button>

                <Button color="danger"
                    className="movies-logout"
                    onClick={handleLogout}>
                    Log out
                </Button>

            </div>

            <div className="bookings-box">

                <h2 className="mb-4">My Bookings</h2>

                {isError&&<Alert color="danger">{message}</Alert>}

                {isLoading&&<Spinner/>}

                {!isLoading&&bookings.length===0&&<p>No bookings found.</p>}

                {bookings.map((booking)=>{
                    return(
                        <div className="booking-card" key={booking._id}>

                            <h4>{booking.movieTitle}</h4>

                            <p>
                                Date: {new Date(booking.bookingDate).toLocaleDateString()}
                            </p>

                            <p>Time: {booking.timing}</p>

                            <p>Ticket Type: {booking.ticketType||"Standard"}</p>

                            <p>Tickets: {booking.tickets}</p>

                            {booking.refreshments?.length>0&&(

                                <div className="my-3">

                                    <h5>Refreshments</h5>

                                    {booking.refreshments.map((item,index)=>(
                                        <div key={index}>

                                            <p>
                                                {item.name} - Quantity: {item.quantity}
                                            </p>

                                            {item.name==="Popcorn"&&(
                                                <p>
                                                    {item.size} - {item.flavour}
                                                </p>
                                            )}

                                            <p>
                                                OMR {(item.price*item.quantity).toFixed(3)}
                                            </p>

                                        </div>
                                    ))}

                                    <p>
                                        Refreshments Total: {booking.refreshmentsTotal} OMR
                                    </p>

                                </div>
                            )}

                            <h5>Total Price: {booking.totalPrice} OMR</h5>

                            <Button
                                color="primary"
                                className="me-2 mt-2"
                                onClick={()=>handleEdit(booking)}
                            >
                                Edit
                            </Button>

                            <Button
                                color="danger"
                                className="mt-2"
                                onClick={()=>handleDelete(booking._id)}
                            >
                                Cancel
                            </Button>

                        </div>
                    )
                })}

                <Modal isOpen={modal} toggle={toggle}
                    className="bookings-modal">

                    <ModalHeader toggle={toggle}>
                        Update Booking
                    </ModalHeader>

                    <ModalBody>

                        {isError&&<Alert color="danger">{message}</Alert>}

                        <p>Ticket Type: {ticketType}</p>

                        <Label>Number of Tickets</Label>

                        <Input
                            type="number"
                            min="1"
                            value={tickets}
                            onChange={(e)=>setTickets(e.target.value)}
                        />

                        <p className="mt-3">
                            Refreshments Total: {refreshmentsTotal} OMR
                        </p>

                        <h5>
                            Total Price: {(tickets*(ticketType==="Pro"?4.5:3))+refreshmentsTotal} OMR
                        </h5>

                    </ModalBody>

                    <ModalFooter>
                        <Button color="primary" onClick={handleUpdate} disabled={isLoading}>
                            Update
                        </Button>

                        <Button color="secondary" onClick={toggle}>
                            Close
                        </Button>
                    </ModalFooter>

                </Modal>

            </div>

            <div className="movies-navbar">

                <div className="nav-item"
                    onClick={()=>navigate("/movies")}>
                    <FaFilm/>
                    Movies
                </div>

                <div className="nav-item nav-active"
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

export default Bookings;