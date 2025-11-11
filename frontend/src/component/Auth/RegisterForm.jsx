import React from 'react'
import { Typography, TextField, Button, FormControl, InputLabel, Select, MenuItem} from '@mui/material'
import { Formik, Form, Field } from 'formik';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../State/Authentication/Action';
import { useDispatch } from 'react-redux';

const initialVlaues = {
    fullName: "",
    email: "",
    password: "",
    role: "ROLE_CUSTOMER"
}

// export const RegisterForm = () => {
//     const navigate = useNavigate()
//     const dispatch = useDispatch()

//     const handleSubmit = (values) => {
//         console.log("form values", values)
//         dispatch(registerUser({userData:values, navigate}))

//     };
   
//   return (
//     <div>
//          <div>
//         <Typography variant='h5' className='text-center'>
//             CREATE AN ACCOUNT
//         </Typography>
//         <Formik onSubmit={handleSubmit} initialValues={initialVlaues}>
//             <Form>
//             <Field 
//                     as={TextField}
//                     name="fullName"
//                     label="full name"
//                     fullWidth
//                     variant='outlined'
//                     margin='normal'
//                 /> 
//                 <Field 
//                     as={TextField}
//                     name="email"
//                     label="email"
//                     fullWidth
//                     variant='outlined'
//                     margin='normal'
//                 /> 
//                 <Field 
//                     as={TextField}
//                     name="password"
//                     label="password"
//                     fullWidth
//                     variant='outlined'
//                     margin='normal'
//                     type='password'
//                 /> 

//                     <Field fullWidth margin='normal'
//                     as={Select}
//                         labelId="role-simple-select-label"
//                         id="demo-simple-select"
//                         name='role'
//                         // value={age}
                        
//                         // onChange={handleChange}
//                     >
//                         <MenuItem value={"ROLE_CUSTOMER"}>Customer</MenuItem>
//                         <MenuItem value={"ROLE_RESTAURANT_OWNER"}>Restaurant Owner</MenuItem>
//                     </Field>
               

//                 <Button sx={{mt:2, padding: "1rem"}} fullWidth type='submit' variant='contained'>Register</Button>
//             </Form>
//         </Formik>
//         <Typography variant='body2' align='center' sx={{mt:3}}>
//             already have an account?
//             <Button size='small ' onClick={() => navigate("/account/login")}>
//                 login
//             </Button>
//         </Typography>
//     </div>
//     </div>
//   )
// }



export const RegisterForm = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = (values) => {
        console.log("form values", values);
        dispatch(registerUser({ userData: values, navigate }));
    };
   
    return (
        <div>
            <div>
                <Typography variant='h5' className='text-center'>
                    CREATE AN ACCOUNT
                </Typography>
                <Formik onSubmit={handleSubmit} initialValues={initialVlaues}>
                    <Form>
                        <Field 
                            as={TextField}
                            name="fullName"
                            label="full name"
                            fullWidth
                            variant='outlined'
                            margin='normal'
                        /> 
                        <Field 
                            as={TextField}
                            name="email"
                            label="email"
                            fullWidth
                            variant='outlined'
                            margin='normal'
                        /> 
                        <Field 
                            as={TextField}
                            name="password"
                            label="password"
                            fullWidth
                            variant='outlined'
                            margin='normal'
                            type='password'
                        /> 

                        <Field fullWidth margin='normal'
                            as={Select}
                            labelId="role-simple-select-label"
                            id="demo-simple-select"
                            name='role'
                        >
                            <MenuItem value={"ROLE_CUSTOMER"}>Customer</MenuItem>
                            <MenuItem value={"ROLE_RESTAURANT_OWNER"}>Restaurant Owner</MenuItem>
                        </Field>

                        <Button sx={{mt:2, padding: "1rem"}} fullWidth type='submit' variant='contained'>Register</Button>
                    </Form>
                </Formik>
                <Typography variant='body2' align='center' sx={{mt:3}}>
                    already have an account?
                    <Button size='small ' onClick={() => navigate("/account/login")}>
                        login
                    </Button>
                </Typography>
            </div>
        </div>
    );
};



