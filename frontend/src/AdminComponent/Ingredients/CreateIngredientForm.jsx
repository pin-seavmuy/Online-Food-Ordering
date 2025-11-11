// import { Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
// import React, { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import CreateIngredientCategoryForm from './CreateIngredientCategoryForm';
// import { createIngredient, createIngredientCategory } from '../../component/State/Ingredients/IngredientsAction';

// const CreateIngredientForm = () => {
//     const dispatch = useDispatch();
//     const jwt = localStorage.getItem('jwt');
//     const {restaurant, ingredients} = useSelector(store => store)
//     const [formData, setFormData] = useState({
//         name: "", 
//         categoryId: "",
//     });
//     const handleSubmit = (e) => {
//         e.preventDefault();
//         const data = {
//             ...formData,
//             restaurantId: restaurant.userRestaurant.id
//         };
//         dispatch(createIngredient({data, jwt}))
//         console.log(data);
       
//     };
//     const handleInputChange = (e) => {
//         const {name, value} = e.target
//         setFormData({
//             ...formData, [name] : value
//         })
//     }
//   return (
//     <div className=''>
//         <div className='p-5'>
//             <h1 className='text-gray-400 text-center text-xl pb-10'>Create Ingredients</h1>
//             <form className='space-y-5' onSubmit={handleSubmit}>
//                 <TextField 
//                     fullWidth 
//                     id='name' 
//                     name='name' 
//                     label='Name' 
//                     variant="outlined" 
//                     onChange={handleInputChange} 
//                     value={formData.name}
//                     >
//                 </TextField>

//                 <FormControl fullWidth>
//                     <InputLabel id="demo-simple-select-label">Category</InputLabel>
//                     <Select
//                     labelId="demo-simple-select-label"
//                     id="demo-simple-select"
//                     value={formData.categoryId}
//                     label="Category"
//                     onChange={handleInputChange}
//                     name="categoryId"
//                     >
//                     {ingredients.category.map((item)=>(
//                         <MenuItem value={item.id}>{item.name}</MenuItem>
//                     ))}
                    
//                 </Select>
//                 </FormControl>

//                 <Button variant='contained' type='submit'>
//                     Create Ingredient
//                 </Button>
//             </form>
//         </div>
//     </div>
//   );
// };

// export default CreateIngredientForm;


import React, { useEffect } from 'react';
import { Box, Button, Card, CardHeader, IconButton, Modal, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import CreateIcon from '@mui/icons-material/Create';
import { Delete } from '@mui/icons-material';
import CreateIngredientForm from './CreateIngredientForm';
import { useDispatch, useSelector } from 'react-redux';
import { getIngredientsOfRestaurant, updateStockOfIngredient } from '../../component/State/Ingredients/IngredientsAction';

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

export default function IngredientTable() {
  const dispatch = useDispatch();
  const jwt = localStorage.getItem('jwt');
  const { restaurant, ingredients } = useSelector(store => store);
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    dispatch(getIngredientsOfRestaurant({ jwt, id: restaurant.userRestaurant.id }));
  }, []);

  const handleUpdateStock = (id) => {
    dispatch(updateStockOfIngredient({ id, jwt }));
  };

  return (
    <Box>
      <Card className='mt-1'>
        <CardHeader
          action={
            <IconButton onClick={handleOpen} aria-label="settings">
              <CreateIcon />
            </IconButton>
          }
          title={"Ingredients"}
          sx={{ pt: 2, alignItems: "center" }}
        />

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="left">Id</TableCell>
                <TableCell align="right">Name</TableCell>
                <TableCell align="right">Category</TableCell>
                <TableCell align="right">Availability</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ingredients.ingredients.map((item) => (
                <TableRow
                  key={item.name}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell component="th" scope="row">{item.id}</TableCell>
                  <TableCell align="right">{item.name}</TableCell>
                  <TableCell align="right">{item.category.name}</TableCell>
                  <TableCell align="right">
                    <Button onClick={() => handleUpdateStock(item.id)}>{item.inStock ? "in_stock" : "out_of_stock"}</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <CreateIngredientForm />
        </Box>
      </Modal>
    </Box>
  );
}

