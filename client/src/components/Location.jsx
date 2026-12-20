import {useEffect,useState} from "react";
import {useDispatch,useSelector} from "react-redux";
import {Button,Alert,Spinner} from "reactstrap";
import {useNavigate} from "react-router-dom";
import {getCinemas} from "../features/CinemaSlice";
import {resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaArrowLeft} from "react-icons/fa";

const Location=()=>{

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const cinemas=useSelector((state)=>state.cinema.cinemas);

    const [location,setLocation]=useState(null);
    const [error,setError]=useState("");
    const [locLoading,setLocLoading]=useState(false);

    const {isLoading,isError,message}=useSelector(
        (state)=>state.cinema
    );

    useEffect(()=>{
        dispatch(getCinemas());
    },[dispatch]);

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const handleLocation=()=>{

        setError("");
        setLocation(null);

        if(!navigator.geolocation){
            setError("Location is not supported");
            return;
        }

        setLocLoading(true);

        navigator.geolocation.getCurrentPosition(
            (position)=>{
                setLocation({
                    lat:position.coords.latitude,
                    lng:position.coords.longitude
                });

                setLocLoading(false);
            },
            ()=>{
                setError("Please allow location access");
                setLocLoading(false);
            }
        );
    }

    const getDistance=(lat,lng)=>{

        const lat1=location.lat*Math.PI/180;
        const lat2=lat*Math.PI/180;

        const dlat=(lat-location.lat)*Math.PI/180;
        const dlng=(lng-location.lng)*Math.PI/180;

        const a=Math.sin(dlat/2)**2+
                Math.cos(lat1)*Math.cos(lat2)*
                Math.sin(dlng/2)**2;

        return 6371*2*Math.asin(Math.min(1,Math.sqrt(a)));
    }

    let nearestCinema=null;
    let minDistance=0;

    if(location){

        for(let i=0;i<cinemas.length;i++){

            if(cinemas[i].isActive){

                const distance=getDistance(
                    cinemas[i].lat,
                    cinemas[i].lng
                );

                if(nearestCinema===null || distance<minDistance){
                    nearestCinema=cinemas[i];
                    minDistance=distance;
                }
            }
        }
    }

    const travelTime=Math.ceil((minDistance/50)*60);

    const handleDirections=()=>{

        window.open(
            `https://www.google.com/maps/dir/?api=1&origin=${location.lat},${location.lng}&destination=${nearestCinema.lat},${nearestCinema.lng}&travelmode=driving`,
            "_blank",
            "noopener,noreferrer"
        );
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

            <div className="location-box">

                <h2 className="mb-4">Find Nearest Cinema</h2>

                {error&&<Alert color="danger">{error}</Alert>}

                {isError&&<Alert color="danger">{message}</Alert>}

                {isLoading&&<Spinner/>}

                {location&&nearestCinema&&(

                    <div>

                        <iframe
                            src={`https://maps.google.com/maps?q=${nearestCinema.lat},${nearestCinema.lng}&output=embed`}
                            className="location-map"
                            title="Cinema Location"
                        />

                        <div className="location-info">

                            <h4>
                                <FaMapMarkerAlt/> {nearestCinema.name}
                            </h4>

                            <p>{nearestCinema.city}</p>

                        </div>

                        <div className="d-flex justify-content-between">

                            <div>
                                <p>Direct Distance</p>
                                <h4>{minDistance.toFixed(2)} KM</h4>
                            </div>

                            <div>
                                <p>Estimated Travel Time</p>
                                <h4>{travelTime} min</h4>
                            </div>

                        </div>

                        <p className="small">
                            Estimated using direct distance and 50 km/h.
                        </p>

                    </div>

                )}

                {location&&!isLoading&&!nearestCinema&&
                    <p className="mt-3">No active cinemas found.</p>
                }

                <Button
                    color="danger"
                    className="mt-3"
                    onClick={handleLocation}
                    disabled={locLoading}
                >
                    {locLoading?"Getting Location...":"Use My Current Location"}
                </Button>

                {location&&nearestCinema&&
                    <Button
                        color="primary"
                        className="mt-2"
                        onClick={handleDirections}
                    >
                        Get Directions
                    </Button>
                }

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

                <div className="nav-item nav-active"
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

export default Location;