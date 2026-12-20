import {useEffect,useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import {Formik,Form,Field} from "formik";
import {Link} from "react-router-dom";
import {Button,Table,Modal,ModalHeader,ModalBody,ModalFooter,FormGroup,Label,Alert} from "reactstrap";
import {getCinemas,updateCinema,deleteCinema} from "../features/CinemaSlice";

const ManageCinemas=()=>{

    const dispatch=useDispatch();

    const {cinemas,isLoading,isError,message}=useSelector(
        (state)=>state.cinema
    );

    const [modal,setModal]=useState(false);
    const [cinema,setCinema]=useState({});

    useEffect(()=>{
        dispatch(getCinemas());
    },[dispatch]);

    const toggle=()=>{
        setModal(!modal);
    }

    const handleEdit=(c)=>{
        setCinema(c);
        setModal(true);
    }

    const handleSave=async(values)=>{

        const result=await dispatch(updateCinema(values));

        if(updateCinema.fulfilled.match(result)){
            toggle();
        }
        else{
            alert(result.payload);
        }
    }

    const handleDelete=(cid)=>{
        if(window.confirm("Are you sure to delete this cinema?")==true)
            dispatch(deleteCinema(cid));
    }

    return(
        <div className="mt-5">

            <h2>Manage Cinemas</h2>

            <Link to="/admin/add-cinema" className="btn btn-primary my-3">
                + Add Cinema
            </Link>

            {isError&&<Alert color="danger">{message}</Alert>}

            <Table dark responsive>

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>City</th>
                        <th>Latitude</th>
                        <th>Longitude</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {cinemas.map((c)=>{

                        return(
                            <tr key={c._id}>

                                <td>{c.name}</td>
                                <td>{c.city}</td>
                                <td>{c.lat}</td>
                                <td>{c.lng}</td>
                                <td>{c.isActive?"Active":"Inactive"}</td>

                                <td>
                                    <Button
                                        color="primary"
                                        className="me-2"
                                        onClick={()=>handleEdit(c)}
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        color="danger"
                                        onClick={()=>handleDelete(c._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>

                            </tr>
                        )
                    })}

                </tbody>

            </Table>

            <Modal isOpen={modal} toggle={toggle}>

                <ModalHeader toggle={toggle}>
                    Edit Cinema
                </ModalHeader>

                <Formik
                    initialValues={cinema}
                    enableReinitialize
                    onSubmit={handleSave}
                >

                    <Form>

                        <ModalBody>

                            <FormGroup>
                                <Label>Cinema Name</Label>
                                <Field name="name" className="form-control" required/>
                            </FormGroup>

                            <FormGroup>
                                <Label>City</Label>
                                <Field name="city" className="form-control" required/>
                            </FormGroup>

                            <FormGroup>
                                <Label>Latitude</Label>
                                <Field name="lat" type="number" step="any"
                                    min="-90" max="90" className="form-control" required/>
                            </FormGroup>

                            <FormGroup>
                                <Label>Longitude</Label>
                                <Field name="lng" type="number" step="any"
                                    min="-180" max="180" className="form-control" required/>
                            </FormGroup>

                            <FormGroup>
                                <Label>
                                    <Field name="isActive" type="checkbox"/>
                                    {" "}Active
                                </Label>
                            </FormGroup>

                        </ModalBody>

                        <ModalFooter>

                            <Button color="primary" type="submit" disabled={isLoading}>
                                Save
                            </Button>

                            <Button color="secondary" type="button" onClick={toggle}>
                                Cancel
                            </Button>

                        </ModalFooter>

                    </Form>

                </Formik>

            </Modal>

        </div>
    )
}

export default ManageCinemas;