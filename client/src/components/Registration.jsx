import { Formik, Form, Field, ErrorMessage } from 'formik';
import {Button, Col, Container, FormGroup,Label,Row, Alert} from 'reactstrap';
import { RegistrationValidation } from '../validations/RegistrationValidation';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register,resetStatus } from '../features/UserSlice';
import logo from '../assets/logo.png';
 
const Registration = () => {
    const {isLoading,isError,message}=useSelector((state)=>state.user);
    const dispatch=useDispatch();
    const navigate=useNavigate();
 
    const handleRegister=async(values,{resetForm})=>{
        dispatch(resetStatus());
        const result=await dispatch(register(values));
        if(register.fulfilled.match(result)){
            resetForm();
            navigate("/",{replace:true});
        }
    }
 
    return (
        <div className='registration-page'>
 
            <Container>
 
                <Row className='justify-content-center align-items-center min-vh-100'>
 
                    <Col xs='12' sm='10' md='6' lg='4'>
 
                        <div className='registration-box'>
                            <div className="d-flex justify-content-center align-items-center">
                        <img src={logo} alt="CineBite Logo" width="280" height="230" className="mb-2"/>
                        </div>
                            
                            <h4 className='text-center'>Create your account</h4><br/>
 
                            <Formik
                                initialValues={{ uname:'',phone:'',email:'',password:'',cpassword:''}}
                                validationSchema={RegistrationValidation}
                                onSubmit={handleRegister}
                            >
 
                                <Form>
                                {isError && (<Alert color="danger">{message}</Alert>)}
                                    <FormGroup>
                                        <Label for="uname"> Full Name</Label>
                                        <Field name="uname" type="text" placeholder="Enter your full name" className="form-control" />
                                        <ErrorMessage name="uname" component="p" style={{ color: 'red' }}/>
 
                                    </FormGroup>

                                     <FormGroup>
                                        <Label for="email">Email</Label>
                                        <Field name="email" type="email" placeholder="Enter your email" className="form-control"/>
                                        <ErrorMessage name="email" component="p" style={{ color: 'red' }}/>
                                    </FormGroup>
 
                                    <FormGroup>
                                        <Label for="phone">Phone Number</Label>
                                        <Field name="phone" type="tel" maxLength="8" placeholder="Enter your phone number +968" className="form-control"/>
                                        <ErrorMessage name="phone" component="p" style={{ color: 'red' }}/>
                                    </FormGroup>
                                   
 
                                    <FormGroup>
                                        <Label for="password"> Password</Label>
                                        <Field  name="password" type="password" placeholder="Enter your password"  className="form-control"/>
                                        <ErrorMessage name="password" component="p" style={{ color: 'red' }}/>
 
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="cpassword">Confirm Password</Label>
                                        <Field name="cpassword" type="password" placeholder="Confirm your password" className="form-control"/>
                                        <ErrorMessage name="cpassword" component="p" style={{ color: 'red' }} />
                                    </FormGroup>
 
                                    
 
                                    <Button color='primary' type='submit' className='w-100'> Sign Up</Button>
 
                                </Form>
                            </Formik>
                            <div className="text-center mt-4">Already have an account? <Link to="/">Login</Link></div>
                        </div>
                    </Col>
 
                    
 
                </Row>
 
            </Container>
 
        </div>
    );
};
 
export default Registration;