import {useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import {useLocation,useNavigate} from "react-router-dom";
import {Button,Alert,Modal,ModalHeader,ModalBody,ModalFooter,Label,Input} from "reactstrap";
import {addBooking,resetBookingStatus} from "../features/BookingSlice";
import {resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaHome,FaArrowLeft,FaCheckCircle} from "react-icons/fa";

const Cart=()=>{

    const location=useLocation();
    const navigate=useNavigate();
    const dispatch=useDispatch();

    const booking=location.state?.booking;
    const movie=location.state?.movie;

    const user=useSelector((state)=>state.user.user);

    const {isLoading,isError,message}=useSelector(
        (state)=>state.booking
    );

    const [items,setItems]=useState(location.state?.items||[]);

    const [modal,setModal]=useState(false);
    const [editModal,setEditModal]=useState(false);
    const [editIndex,setEditIndex]=useState(-1);
    const [quantity,setQuantity]=useState(1);
    const [totalPrice,setTotalPrice]=useState(0);

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const handleEditTicket=()=>{

        navigate("/book-ticket",{
            state:{
                movie:movie,
                booking:booking,
                items:items
            }
        });
    }

    const handleDeleteTicket=()=>{
        if(window.confirm("Are you sure to cancel this booking?")){
            navigate("/movies");
        }
    }

    const handleEdit=(index)=>{
        setEditIndex(index);
        setQuantity(items[index].quantity);
        setEditModal(true);
    }

    const handleUpdate=()=>{

        if(!Number.isInteger(Number(quantity)) || quantity<1){
            alert("Invalid quantity");
            return;
        }

        const newItems=[...items];

        newItems[editIndex]={
            ...newItems[editIndex],
            quantity:Number(quantity)
        };

        setItems(newItems);
        setEditModal(false);
    }

    const handleDelete=(index)=>{

        const newItems=items.filter(
            (item,i)=>i!==index
        );

        setItems(newItems);
    }

    const handleBooking=async()=>{

        dispatch(resetBookingStatus());

        const bdata={
            ...booking,
            email:user.email,
            refreshments:items
        };

        const result=await dispatch(addBooking(bdata));

        if(addBooking.fulfilled.match(result)){
            setTotalPrice(result.payload.booking.totalPrice);
            setModal(true);
        }
    }

    if(!user.email){
        return <Button onClick={()=>navigate("/")}>Please Login</Button>
    }

    if(!booking || !movie){
        return <Button onClick={()=>navigate("/movies")}>Back to Movies</Button>
    }

    let ticketPrice=3;

    if(booking.ticketType==="Pro"){
        ticketPrice=4.5;
    }

    const ticketTotal=booking.tickets*ticketPrice;

    let refreshmentsTotal=0;

    for(let i=0;i<items.length;i++){
        refreshmentsTotal=refreshmentsTotal+(items[i].quantity*items[i].price);
    }

    const total=ticketTotal+refreshmentsTotal;

    return(
        <div className="movies-page">

            <div className="movies-header">

                <div>
                    <button className="home-icon"
                        onClick={()=>navigate("/home")}>
                        <FaHome/>
                    </button>

                    <button className="home-icon"
                        onClick={()=>navigate("/refreshments",{
                            state:{
                                movie:movie,
                                booking:booking,
                                items:items
                            }
                        })}>
                        <FaArrowLeft/>
                    </button>
                </div>

                <Button color="danger"
                    className="movies-logout"
                    onClick={handleLogout}>
                    Log out
                </Button>

            </div>

            <div className="bookings-box">

                <h2 className="text-center mb-4">Your Cart</h2>

                {isError&&<Alert color="danger">{message}</Alert>}

                <h4>Movie Ticket</h4>

                <div className="booking-card">

                    <h4>{movie.title}</h4>

                    <p>Date: {booking.bookingDate}</p>

                    <p>Time: {booking.timing}</p>

                    <p>Ticket Type: {booking.ticketType}</p>

                    <p>Tickets: {booking.tickets}</p>

                    <h5>OMR {ticketTotal.toFixed(3)}</h5>

                    <Button color="primary"
                        className="me-2 mt-2"
                        onClick={handleEditTicket}>
                        Edit
                    </Button>

                    <Button color="danger"
                        className="mt-2"
                        onClick={handleDeleteTicket}>
                        Delete
                    </Button>

                </div>

                <h4>Refreshments</h4>

                {items.length===0&&<p>No refreshments selected.</p>}

                {items.map((item,index)=>(
                    <div className="booking-card" key={index}>

                        <h5>{item.name}</h5>

                        {item.name==="Popcorn"&&(
                            <p>{item.size} - {item.flavour}</p>
                        )}

                        <p>Quantity: {item.quantity}</p>

                        <h5>
                            OMR {(item.price*item.quantity).toFixed(3)}
                        </h5>

                        <Button color="primary"
                            className="me-2 mt-2"
                            onClick={()=>handleEdit(index)}>
                            Edit
                        </Button>

                        <Button color="danger"
                            className="mt-2"
                            onClick={()=>handleDelete(index)}>
                            Delete
                        </Button>

                    </div>
                ))}

                <div className="d-flex justify-content-between my-4">
                    <h4>Total</h4>
                    <h4>OMR {total.toFixed(3)}</h4>
                </div>

                <Button color="primary"
                    className="w-100"
                    onClick={()=>navigate("/refreshments",{
                        state:{
                            movie:movie,
                            booking:booking,
                            items:items
                        }
                    })}>
                    Add More Refreshments
                </Button>

                <Button color="primary"
                    className="w-100 mt-3"
                    onClick={handleBooking}
                    disabled={isLoading}>
                    Confirm Booking
                </Button>

            </div>

            <Modal
                isOpen={editModal}
                toggle={()=>setEditModal(!editModal)}
                className="bookings-modal"
            >

                <ModalHeader toggle={()=>setEditModal(false)}>
                    Update Refreshment
                </ModalHeader>

                <ModalBody>

                    <Label>Quantity</Label>

                    <Input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e)=>setQuantity(e.target.value)}
                    />

                </ModalBody>

                <ModalFooter>

                    <Button color="primary" onClick={handleUpdate}>
                        Update
                    </Button>

                    <Button color="secondary"
                        onClick={()=>setEditModal(false)}>
                        Cancel
                    </Button>

                </ModalFooter>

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
                        Your movie tickets and selected refreshments
                        have been booked successfully.
                    </p>

                    <div className="d-flex justify-content-between mb-4">
                        <h5>Total Price</h5>
                        <h5>OMR {totalPrice.toFixed(3)}</h5>
                    </div>

                    <Button color="primary"
                        onClick={()=>navigate("/home")}>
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

export default Cart;