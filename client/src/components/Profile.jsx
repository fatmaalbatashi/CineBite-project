import {Formik,Form,Field} from "formik";
import {Button,FormGroup,Label,Alert,Input} from "reactstrap";
import {useSelector,useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {updateProfile,resetStatus} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser,FaArrowLeft} from "react-icons/fa";

const Profile=()=>{

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const {user,isLoading,isError,message}=useSelector(
        (state)=>state.user
    );

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const handleUpdate=async(values)=>{

        const result=await dispatch(updateProfile(values));

        if(updateProfile.fulfilled.match(result)){
            alert("Profile Updated");
        }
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

            <div className="profile-box">

                <h2>My Profile</h2>
                <p>Manage your account details</p>

                <Formik
                    initialValues={{
                        _id:user._id,
                        uname:user.uname,
                        phone:user.phone
                    }}
                    enableReinitialize
                    onSubmit={handleUpdate}
                >

                    <Form>

                        {isError&&<Alert color="danger">{message}</Alert>}

                        <FormGroup>
                            <Label>Full Name</Label>
                            <Field
                                name="uname"
                                className="form-control"
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Email</Label>
                            <Input
                                type="email"
                                value={user.email}
                                readOnly
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Phone Number</Label>
                            <Field
                                name="phone"
                                type="tel"
                                maxLength="8"
                                className="form-control"
                                required
                            />
                        </FormGroup>

                        <Button
                            color="secondary"
                            type="button"
                            className="mt-4"
                            onClick={()=>navigate("/change-password")}
                        >
                            Change Password
                        </Button>

                        <Button
                            color="primary"
                            type="submit"
                            className="mt-2"
                            disabled={isLoading}
                        >
                            Update Profile
                        </Button>

                        <Button
                            color="secondary"
                            type="button"
                            className="mt-2"
                            onClick={()=>navigate("/about")}
                        >
                            About Us
                        </Button>

                    </Form>

                </Formik>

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

export default Profile;