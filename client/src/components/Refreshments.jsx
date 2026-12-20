import {useEffect,useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import {useLocation,useNavigate} from "react-router-dom";
import {Button,Modal,ModalHeader,ModalBody,ModalFooter,Label,Input,Alert,Spinner} from "reactstrap";
import {getRefreshments} from "../features/BookingSlice";
import {resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaHome,FaArrowLeft} from "react-icons/fa";

const Refreshments=()=>{

    const location=useLocation();
    const navigate=useNavigate();
    const dispatch=useDispatch();

    const booking=location.state?.booking;
    const movie=location.state?.movie;

    const user=useSelector((state)=>state.user.user);

    const {refreshments,isLoading,isError,message}=useSelector(
        (state)=>state.booking
    );

    const [selectedRefreshments,setSelectedRefreshments]=useState(
        location.state?.items||[]
    );

    const [modal,setModal]=useState(false);
    const [item,setItem]=useState(null);
    const [size,setSize]=useState("Small");
    const [flavour,setFlavour]=useState("Plain");
    const [quantity,setQuantity]=useState(1);

    const foodIcons={
        "Popcorn":"🍿",
        "Nachos":"🍟",
        "Soft Drink":"🥤",
        "Hot Dog":"🌭",
        "Chocolate Bar":"🍫",
        "Water":"💧"
    };

    useEffect(()=>{
        dispatch(getRefreshments());
    },[dispatch]);

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const toggle=()=>{
        setModal(!modal);
    }

    const handleSelect=(food)=>{
        setItem(food);
        setSize("Small");
        setFlavour("Plain");
        setQuantity(1);
        setModal(true);
    }

    let price=0;

    if(item){

        price=item.price;

        if(item.name==="Popcorn"){

            if(size==="Medium"){
                price=2.5;
            }
            else if(size==="Large"){
                price=3;
            }
        }
    }

    const handleAdd=()=>{

        const food={
            name:item.name,
            size:item.name==="Popcorn"?size:"Regular",
            flavour:item.name==="Popcorn"?flavour:"",
            quantity:quantity,
            price:price
        };

        setSelectedRefreshments([...selectedRefreshments,food]);

        setModal(false);
    }

    const handleCart=()=>{

        navigate("/cart",{
            state:{
                booking:booking,
                movie:movie,
                items:selectedRefreshments
            }
        });
    }

    if(!user.email){
        return <Button onClick={()=>navigate("/")}>Please Login</Button>
    }

    if(!booking || !movie){
        return <Button onClick={()=>navigate("/movies")}>Back to Movies</Button>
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
                        onClick={()=>navigate("/book-ticket",{
                            state:{movie:movie,booking:booking,items:selectedRefreshments}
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

                <h2 className="text-center mb-4">Refreshments</h2>

                {isError&&<Alert color="danger">{message}</Alert>}

                {isLoading&&<Spinner/>}

                {refreshments.map((food)=>(
                    <div className="booking-card d-flex align-items-center justify-content-between"
                        key={food.name}>

                        <div className="d-flex align-items-center">

                            <span className="refreshment-icon">
                                {foodIcons[food.name]}
                            </span>

                            <div>
                                <h5>{food.name}</h5>
                                <p>OMR {food.price.toFixed(3)}</p>
                            </div>

                        </div>

                        <Button color="primary"
                            onClick={()=>handleSelect(food)}>
                            Add
                        </Button>

                    </div>
                ))}

                <Button color="primary"
                    className="w-100"
                    onClick={handleCart}>

                    View Cart ({selectedRefreshments.length})

                </Button>

            </div>

            {item&&(

                <Modal isOpen={modal} toggle={toggle}
                    className="bookings-modal">

                    <ModalHeader toggle={toggle}>
                        {item.name}
                    </ModalHeader>

                    <ModalBody>

                        <div className="text-center refreshment-popup-icon">
                            {foodIcons[item.name]}
                        </div>

                        <h4>OMR {price.toFixed(3)}</h4>

                        {item.name==="Popcorn"&&(

                            <div>

                                <h5 className="mt-4">Size</h5>

                                <div>
                                    <Label>
                                        <Input type="radio"
                                            name="size"
                                            checked={size==="Small"}
                                            onChange={()=>setSize("Small")}/>
                                        {" "}Small - OMR 2.000
                                    </Label>
                                </div>

                                <div>
                                    <Label>
                                        <Input type="radio"
                                            name="size"
                                            checked={size==="Medium"}
                                            onChange={()=>setSize("Medium")}/>
                                        {" "}Medium - OMR 2.500
                                    </Label>
                                </div>

                                <div>
                                    <Label>
                                        <Input type="radio"
                                            name="size"
                                            checked={size==="Large"}
                                            onChange={()=>setSize("Large")}/>
                                        {" "}Large - OMR 3.000
                                    </Label>
                                </div>

                                <h5 className="mt-4">Flavour</h5>

                                {["Plain","Butter","Caramel","Cheese"].map((f)=>(
                                    <div key={f}>
                                        <Label>
                                            <Input type="radio"
                                                name="flavour"
                                                checked={flavour===f}
                                                onChange={()=>setFlavour(f)}/>
                                            {" "}{f}
                                        </Label>
                                    </div>
                                ))}

                            </div>
                        )}

                        <h5 className="mt-3">Quantity</h5>

                        <Button color="secondary"
                            onClick={()=>{
                                if(quantity>1){
                                    setQuantity(quantity-1);
                                }
                            }}>
                            -
                        </Button>

                        <span className="mx-3">{quantity}</span>

                        <Button color="secondary"
                            onClick={()=>setQuantity(quantity+1)}>
                            +
                        </Button>

                        <h5 className="mt-3">
                            Total: {(price*quantity).toFixed(3)} OMR
                        </h5>

                    </ModalBody>

                    <ModalFooter>

                        <Button color="danger" onClick={handleAdd}>
                            Add to Order
                        </Button>

                    </ModalFooter>

                </Modal>

            )}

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

export default Refreshments;