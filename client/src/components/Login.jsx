
import {Alert, Button, Col, Container, FormGroup, Input, Label, Row, Spinner} from 'reactstrap';
import {Formik,Form,Field,ErrorMessage} from 'formik';
import { LoginValidation } from '../validations/LoginValidation';
import { login,resetStatus } from '../features/UserSlice';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Login =()=>{
    
    const {isLoading,isError,message}=useSelector((state)=>state.user);
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogin=async(values,{resetForm})=>{
        dispatch(resetStatus());

        const result=await dispatch(login(values));

        if(login.fulfilled.match(result)){
            resetForm();

            if(values.email === "admin@gmail.com"){
                navigate("/admin",{replace:true});
            }
            else{
                navigate("/home",{replace:true});
            }
        }
    }

    return(
        <div className='login-page'>
            <Container>
                <Row className='justify-content-center align-items-center min-vh-100'>
                    <Col xs="12" sm="10" md="6" lg="4">
                        <div className='login-box'>
                            <div className="d-flex justify-content-center align-items-center">
                                <img src={logo} alt="CineBite Logo" width="280" height="230" className="mb-2"/>
                            </div>

                            <h4 className='text-center'>Welcome Back</h4><br/>

                            <Formik
                                initialValues={{email:'',password:''}}
                                validationSchema={LoginValidation}
                                onSubmit={handleLogin}
                            >
                                {({isSubmitting})=>(
                                    <Form>
                                        {isError && (<Alert color="danger">{message}</Alert>)}

                                        <FormGroup>
                                            <Label for="email">Email</Label>
                                            <Field name="email" type="email" placeholder="Enter your email" className='form-control'/>
                                            <ErrorMessage name="email" component="p" style={{color:'red'}}/>
                                        </FormGroup>

                                        <FormGroup>
                                            <Label for="password">Password</Label>
                                            <Field name="password" type="password" placeholder="Enter password" className='form-control'/>
                                            <ErrorMessage name="password" component="p" style={{color:'red'}}/>
                                        </FormGroup>

                                        <Button color="primary" type="submit" className='w-100' disabled={isLoading}>
                                            {isLoading?(<>
                                                <Spinner size="sm" className='me-2'>Authenticating...</Spinner>
                                            </>):("Login")}
                                        </Button>
                                    </Form>
                                )}
                            </Formik>

                            <div className='text-center mt-4'>
                                <span>Don't have an account?</span>{" "}
                                <a href="/register" className='text-decoration-underline'>
                                    Sign Up
                                </a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Login;

