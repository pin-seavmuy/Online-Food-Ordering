// import { Box, Button, Grid, Modal, TextField, Typography } from '@mui/material'
// import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
// import React from 'react'
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
// import dayjs from 'dayjs';

// const style = {
//   position: 'absolute',
//   top: '50%',
//   left: '50%',
//   transform: 'translate(-50%, -50%)',
//   width: 400,
//   bgcolor: 'background.paper',
//   border: '2px solid #000',
//   boxShadow: 24,
//   p: 4,
// };

// export const Events = () => {
//   const [open, setOpen] = React.useState(false);
//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);
//   const [formValues, setFormValues] = React.useState({
//     image: "",
//     location: "",
//     name: "",
//     startedAt: null,
//     endsAt: null,
//   })
//   const handleSubmit  = () => {

//   }
//   const handleFormChange = (e) => {
//     setFormValues({
//      ...formValues, [e.target.name]: e.target.value})
//   }
//   const handleDateChange = (date, dateType) => {
//     const formatedDate = dayjs(date).format("MMMM DD, YYYY hh:mm A ");
//     setFormValues({...formValues, [dateType]: formatedDate})
//   }
//   return (
//     <div className='p-5'>
//       <Button onClick={handleOpen} variant='contained'>Create New Event</Button>

//       <Modal
//         open={open}
//         onClose={handleClose}
//         aria-labelledby="modal-modal-title"
//         aria-describedby="modal-modal-description"
//       >
//         <Box sx={style}>
//         <form onSubmit={handleSubmit}>
//           <Grid container spacing={3}>
//             <Grid item xs={12}>
//                 <TextField 
//                   fullWidth 
//                   name='image' 
//                   label='image URL' 
//                   variant="outlined" 
//                   onChange={handleFormChange} 
//                   value={formValues.image} 
//                 />
//             </Grid>

//             <Grid item xs={12}>
//                 <TextField 
//                   fullWidth 
//                   name='location' 
//                   label='Location' 
//                   variant="outlined" 
//                   value={formValues.location}
//                   onChange={handleFormChange} 
//                 />
//             </Grid>

//             <Grid item xs={12}>
//                 <TextField 
//                   fullWidth 
//                   name='name' 
//                   label='Event Name' 
//                   variant="outlined" 
//                   onChange={handleFormChange} 
//                   value={formValues.name}
//                 />
//             </Grid>

//             <Grid item xs={12}>
//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DateTimePicker 
//                   renderInput = {(props) => <TextField {...props} />}
//                   label = "Start Date and Time"
//                   value = {formValues.startedAt}
//                   onChange={(newValue) =>
//                     handleDateChange(newValue, "startAt")
//                   }
//                   inputFormat = "MM/dd/yyyy hh:mm a"
//                   className='w-full'
//                   sx={{width: "100%"}}
//                 />
//               </LocalizationProvider>
//             </Grid>

//             <Grid item xs={12}>
//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DateTimePicker 
//                   renderInput = {(props) => <TextField {...props} />}
//                   label = "End Date and Time"
//                   value = {formValues.endsAt}
//                   onChange={(newValue) =>
//                     handleDateChange(newValue, "endsAt")
//                   }
//                   inputFormat = "MM/dd/yyyy hh:mm a"
//                   className='w-full'
//                   sx={{width: "100%"}}
//                 />
//               </LocalizationProvider>
//             </Grid>

//           </Grid>
//           <Button className='' variant='contained' color="primary" type='submit'>Create Restaurant</Button>
//         </form>
//         </Box>
//       </Modal>
//     </div>
//   )
// }


import { Box, Button, Grid, Modal, TextField } from '@mui/material';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import React, { useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useDispatch, useSelector } from 'react-redux';
import { createEvent } from '@testing-library/react';
import { createEventAction } from '../../component/State/Restaurant/RestaurantAction';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const initialValues = {
  image: '',
  location: '',
  name: '',
  startedAt: null,
  endsAt: null,
};

export const Events = () => {
  const [open, setOpen] = useState(false);
  const [formValues, setFormValues] = useState(initialValues);
  const {restaurant} = useSelector(store => store)
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submit", formValues);
    dispatch(
      createEventAction({
        data:formValues, 
        restaurantId: restaurant.userRestaurant?.id,
        jwt
      })
    );
    setFormValues(initialValues);
  };

  const handleFormChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleDateChange = (date, dateType) => {
    setFormValues({ ...formValues, [dateType]: date });
  };

  return (
    <div className='p-5'>
      <Button onClick={handleOpen} variant='contained' className='space-y-4'>
        Create New Event
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name='image'
                  label='image URL'
                  variant='outlined'
                  onChange={handleFormChange}
                  value={formValues.image}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name='location'
                  label='Location'
                  variant='outlined'
                  value={formValues.location}
                  onChange={handleFormChange}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name='name'
                  label='Event Name'
                  variant='outlined'
                  onChange={handleFormChange}
                  value={formValues.name}
                />
              </Grid>

              <Grid item xs={12}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    renderInput={(props) => <TextField {...props} />}
                    label='Start Date and Time'
                    value={formValues.startedAt}
                    onChange={(newValue) => handleDateChange(newValue, 'startedAt')}
                    inputFormat="MMMM DD, YYYY hh:mm A"
                    className='w-full'
                    sx={{ width: '100%' }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item xs={12}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    renderInput={(props) => <TextField {...props} />}
                    label='End Date and Time'
                    value={formValues.endsAt}
                    onChange={(newValue) => handleDateChange(newValue, 'endsAt')}
                    inputFormat="MMMM DD, YYYY hh:mm A"
                    className='w-full'
                    sx={{ width: '100%' }}
                  />
                </LocalizationProvider>
              </Grid>
            </Grid>

            <Box mt={2}>
              <Button variant='contained' color='primary' type='submit'>
                Submit
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </div>
  );
};
