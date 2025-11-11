import React from 'react'
import HomeIcon from '@mui/icons-material/Home';
import { Card } from '@mui/material';
import Button from '@mui/material/Button';

const AddressCard = ({item, showButton, handleSelectAddress}) => {
  
  return (
    <Card className="flex gap-5 w-64 p-5">
        <HomeIcon/>
        <div className='space-y-3 text-gray-500'>
            <h1 className='font-semibold text-lg text-white'>Home</h1>
            <p>
            #68, corner of street 136 and 15 Phar Kandal 1, Phnom Penh
            </p>
            {showButton && (
                <Button variant="outlined" fullWidth onClick={() => handleSelectAddress(item)}>select</Button>
            )}
        </div>
    </Card>
  )
}

export default AddressCard
