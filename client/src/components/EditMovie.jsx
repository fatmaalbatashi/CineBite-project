import {useState} from "react";
import {useDispatch} from "react-redux";
import {Button,Modal,ModalHeader,ModalBody,ModalFooter,FormGroup,Label} from "reactstrap";
import {Formik,Form,Field} from "formik";
import {updateMovie,getMovies} from "../features/MovieSlice";

const EditMovie=({movie})=>{

    const [modal,setModal]=useState(false);
    const dispatch=useDispatch();

    const toggle=()=>{
        setModal(!modal);
    }

    const handleUpdate=async(values)=>{
        const result=await dispatch(updateMovie(values));

        if(updateMovie.fulfilled.match(result)){
            dispatch(getMovies());
            toggle();
        }
        else{
            alert(result.payload);
        }
    }

    return(
        <>
            <Button color="primary" className="me-2" onClick={toggle}>
                Edit
            </Button>

            <Modal isOpen={modal} toggle={toggle}>
                <ModalHeader toggle={toggle}>
                    Edit Movie
                </ModalHeader>

                <Formik
                    initialValues={{
                        _id:movie._id,
                        poster:movie.poster,
                        title:movie.title,
                        genre:movie.genre,
                        rating:movie.rating,
                        description:movie.description,
                        timing:movie.timing,
                        startDate:movie.startDate,
                        endDate:movie.endDate
                    }}
                    onSubmit={handleUpdate}
                >
                    {({isSubmitting})=>(
                        <Form>
                            <ModalBody>

                                <FormGroup>
                                    <Label>Movie Poster</Label>
                                    <Field name="poster" type="url" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Title</Label>
                                    <Field name="title" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Genre</Label>
                                    <Field name="genre" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Rating</Label>
                                    <Field name="rating" type="number" min="0" max="10" step="0.1" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Description</Label>
                                    <Field name="description" as="textarea" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Timing</Label>
                                    <Field name="timing" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>Start Date</Label>
                                    <Field name="startDate" type="date" className="form-control" required/>
                                </FormGroup>

                                <FormGroup>
                                    <Label>End Date</Label>
                                    <Field name="endDate" type="date" className="form-control" required/>
                                </FormGroup>

                            </ModalBody>

                            <ModalFooter>
                                <Button color="primary" type="submit" disabled={isSubmitting}>
                                    Update
                                </Button>

                                <Button color="secondary" type="button" onClick={toggle}>
                                    Cancel
                                </Button>
                            </ModalFooter>
                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    )
}

export default EditMovie;