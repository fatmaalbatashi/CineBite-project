import {useEffect} from "react";
import {Formik,Form,Field} from "formik";
import {Button,FormGroup,Label,Alert} from "reactstrap";
import {useSelector,useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {changePassword,resetStatus,resetUserMessage} from "../features/UserSlice";
import {FaFilm,FaListUl,FaMapMarkerAlt,FaRegUser} from "react-icons/fa";

const ChangePassword=()=>{

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const {user,isLoading,isError,message}=useSelector(
        (state)=>state.user
    );

    useEffect(()=>{
        dispatch(resetUserMessage());
    },[dispatch]);

    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/");
    }

    const handleUpdate=async(values)=>{

        const result=await dispatch(changePassword(values));

        if(changePassword.fulfilled.match(result)){
            alert("Password Updated Successfully");
            dispatch(resetStatus());
            navigate("/");
        }
    }

    if(!user.email){
        return <Button onClick={()=>navigate("/")}>Please Login</Button>
    }

    return(
        <div className="movies-page">

            <div className="movies-header justify-content-end">

                <Button
                    color="danger"
                    className="movies-logout"
                    onClick={handleLogout}
                >
                    Log out
                </Button>

            </div>

            <div className="profile-box">

                <h2>Change Password</h2>

                <p>Update your account password securely.</p>

                <Formik
                    initialValues={{
                        email:user.email,
                        currentPassword:"",
                        newPassword:"",
                        confirmPassword:""
                    }}
                    onSubmit={handleUpdate}
                >

                    <Form>

                        {isError&&<Alert color="danger">{message}</Alert>}

                        <FormGroup>

                            <Label>Current Password</Label>

                            <Field
                                name="currentPassword"
                                type="password"
                                placeholder="Enter current password"
                                className="form-control"
                                required
                            />

                        </FormGroup>

                        <FormGroup>

                            <Label>New Password</Label>

                            <Field
                                name="newPassword"
                                type="password"
                                placeholder="Enter new password"
                                className="form-control"
                                minLength="8"
                                required
                            />

                        </FormGroup>

                        <FormGroup>

                            <Label>Confirm New Password</Label>

                            <Field
                                name="confirmPassword"
                                type="password"
                                placeholder="Enter confirm new password"
                                className="form-control"
                                required
                            />

                        </FormGroup>

                        <Button
                            color="danger"
                            type="submit"
                            className="password-update mt-4"
                            disabled={isLoading}
                        >
                            Update Password
                        </Button>

                        <Button
                            color="secondary"
                            type="button"
                            className="mt-2"
                            onClick={()=>navigate("/profile")}
                        >
                            Cancel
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

export default ChangePassword;