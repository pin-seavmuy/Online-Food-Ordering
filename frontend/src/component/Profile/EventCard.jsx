// import React from 'react'
// import { Card, CardMedia, CardContent, Typography } from '@mui/material'

// export const EventCard = () => {
//   return (
//     <div>
//         <Card>
//             <CardMedia
//             sx={{height:345}}
//             src='https://cdn.pixabay.com/photo/2024/02/28/06/56/ai-generated-8601397_640.png' alt=''/>
//             <CardContent>
//                 <Typography varaint='h5' >
//                     Sandwich Paradise
//                 </Typography>
//             </CardContent>
//         </Card>
//     </div>
//   )
// }


import React from 'react'
import { Card, CardActions, CardMedia, CardContent, Typography, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';

export const EventCard = () => {
  return (
    <div>
        <Card sx={{width: 345}}>
            <CardMedia
              sx={{ height: 345 }}
              component="img" // Specify the component prop
              src="https://cdn.pixabay.com/photo/2024/02/28/06/56/ai-generated-8601397_640.png" // Correct the image URL
              alt="Event Image" // Provide alt text for accessibility
            />
            <CardContent>
                <Typography variant="h5">
                    Nham Nham
                </Typography>
                <Typography variant="body-2">
                    50% off on your first order
                </Typography>
                <div className='py-2 space-y-2'>
                  <p>{"Phnom Penh"}</p>
                  <p className='text-sm text-blue-500'>Februray 24, 2024 12;00 AM</p>
                  <p className='text-sm text-red-500'>March 08, 2024 12;00 AM</p>
                </div>
            </CardContent>
            {false && <CardActions>
              <IconButton>
                <DeleteIcon/>
              </IconButton>
            </CardActions>}
        </Card>
    </div>
  )
}
