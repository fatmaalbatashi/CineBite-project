import * as yup from 'yup';
 
export const RegistrationValidation = yup.object().shape({
    uname: yup.string().required("name is required..").min(3, "name must be at least 3 chars"),
    phone: yup.string().required("Phone number is required").matches(/^[79]\d{7}$/, "Enter 8 digits starting with 7 or 9"),
    email: yup.string().required("Email is required").email("Enter a valid email"),
    password: yup.string().required("enter password..").min(8, "password must be at least 8 characters"),
    cpassword: yup.string().required("confirm password..").oneOf([yup.ref("password")], "passwords must match"),
});
 