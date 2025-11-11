export const isPresentInFavorites = (favorites, restaurant) =>{
    for(let item of favorites) {
        if(restaurant.id === item.id){
            return true
        }
    }
    return false;
}

// export const isPresentInFavorites = (favorites, restaurant) => {
//     if (!restaurant) {
//       return false;
//     }
//     return favorites.some(item => item.id === restaurant.id);
//   };
  
