import {Formik,Form,Field} from "formik";
import {Button,Container} from "reactstrap";
import {useDispatch} from "react-redux";
import {Link,useNavigate} from "react-router-dom";
import {addCinema} from "../features/CinemaSlice";
import {resetStatus} from "../features/UserSlice";
import Halflogo from "../assets/Halflogo.png";
import "./admin.css";

const AddCinema=()=>{

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleAdd=async(values)=>{

        if(!values.name.trim() || !values.city.trim()){
            alert("Enter cinema name and city");
            return;
        }

        const result=await dispatch(addCinema(values));

        if(addCinema.fulfilled.match(result)){
            navigate("/admin");
        }
        else{
            alert(result.payload || "Unable to add cinema");
        }
    }

    return(
        <div className="admin-page">

            <div className="admin-header">
                <div className="admin-heading">

                    <Link to="/admin" className="back-arrow">
                        ←
                    </Link>

                    <div className="d-flex align-items-center gap-2">
                        <img src={Halflogo} alt="CineBite Logo"
                            style={{width:"58px",height:"41px",objectFit:"contain"}}/>

                        <h2 style={{color:"#b8d1f3",margin:0}}>
                            Cine<span style={{color:"#ff111a"}}>Bite</span>
                        </h2>
                    </div>
                </div>

                <Link to="/" className="logout-button"
                    onClick={()=>dispatch(resetStatus())}>
                    Log out
                </Link>
            </div>

            <Container className="admin-content">

                <div className="admin-panel add-panel">

                    <h1>Add Cinema</h1>

                    <p className="panel-subtitle">
                        Add a new cinema to the system.
                    </p>

                    <Formik
                        initialValues={{
                            name:"",
                            city:"",
                            lat:"",
                            lng:"",
                            isActive:true
                        }}
                        onSubmit={handleAdd}
                    >
                        {({isSubmitting})=>(
                            <Form className="admin-form">

                                <div className="form-row">
                                    <label htmlFor="name">Cinema Name *</label>
                                    <Field id="name" name="name" type="text"
                                        className="form-control"
                                        placeholder="Enter cinema name" required/>
                                </div>

                                <div className="form-row">
                                    <label htmlFor="city">City *</label>
                                    <Field id="city" name="city" type="text"
                                        className="form-control"
                                        placeholder="Enter city" required/>
                                </div>

                                <div className="form-row">
                                    <label htmlFor="lat">Latitude *</label>
                                    <Field id="lat" name="lat" type="number"
                                        min="-90" max="90" step="any"
                                        className="form-control"
                                        placeholder="Enter latitude" required/>
                                </div>

                                <div className="form-row">
                                    <label htmlFor="lng">Longitude *</label>
                                    <Field id="lng" name="lng" type="number"
                                        min="-180" max="180" step="any"
                                        className="form-control"
                                        placeholder="Enter longitude" required/>
                                </div>

                                <div className="form-row">
                                    <span className="field-label">Status</span>

                                    <div className="form-check mt-3">
                                        <Field id="isActive" name="isActive"
                                            type="checkbox" className="form-check-input"/>

                                        <label htmlFor="isActive" className="form-check-label">
                                            Active
                                        </label>
                                    </div>
                                </div>

                                <div className="admin-actions">

                                    <Link to="/admin" className="btn cancel-button">
                                        Cancel
                                    </Link>

                                    <Button type="submit" color="primary"
                                        disabled={isSubmitting}>
                                        {isSubmitting?"Adding...":"Add Cinema"}
                                    </Button>

                                </div>

                            </Form>
                        )}
                    </Formik>

                </div>
            </Container>
        </div>
    )
}

export default AddCinema;