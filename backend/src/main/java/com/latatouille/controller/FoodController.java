//package com.latatouille.controller;
//
//import com.latatouille.model.Food;
//import com.latatouille.model.Restaurant;
//import com.latatouille.model.User;
//import com.latatouille.request.CreateFoodRequest;
//import com.latatouille.service.FoodService;
//import com.latatouille.service.RestaurantService;
//import com.latatouille.service.UserService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/food'")
//public class FoodController {
//    @Autowired
//    private FoodService foodService;
//
//    @Autowired
//    private UserService userService;
//
//    @Autowired
//    private RestaurantService restaurantService;
//
//
//    @GetMapping("'/search")
//    public ResponseEntity<List<Food>> searchFood(@RequestParam String name,
//                                                 @RequestHeader("Authorization") String jwt) throws Exception{
//        User user = userService.findUserByJwtToken(jwt);
//
//        List<Food> foods = foodService.searchFood(name);
//
//        return new ResponseEntity<>(foods, HttpStatus.CREATED);
//    }
//
//    @GetMapping("'/restaurant/{restaurantId}")
//    public ResponseEntity<List<Food>> getRestaurantFood(
//            @RequestParam boolean vegetarian,
//            @RequestParam boolean seasonal,
//            @RequestParam boolean nonveg,
//            @RequestParam(required = false) String food_category,
//            @PathVariable Long restaurantId,
//            @RequestHeader("Authorization") String jwt) throws Exception{
//        User user = userService.findUserByJwtToken(jwt);
//
//        List<Food> foods = foodService.getRestaurantsFood(restaurantId,vegetarian,nonveg,seasonal,food_category);
//
//        return new ResponseEntity<>(foods, HttpStatus.OK);
//    }
//}


package com.latatouille.controller;

import com.latatouille.model.Food;
import com.latatouille.model.User;
import com.latatouille.service.FoodService;
import com.latatouille.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food") // Removed extra single quote
public class FoodController {

    @Autowired
    private FoodService foodService;

    @Autowired
    private UserService userService;

    @GetMapping("/search") // Removed extra single quote
    public ResponseEntity<List<Food>> searchFood(@RequestParam String name,
                                                 @RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        List<Food> foods = foodService.searchFood(name);
        return new ResponseEntity<>(foods, HttpStatus.OK); // Changed HttpStatus.CREATED to HttpStatus.OK
    }

//    @GetMapping("/restaurant/{restaurantId}") // Removed extra single quote
//    public ResponseEntity<List<Food>> getRestaurantFood(
//            @RequestParam (required = false) boolean vegetarian,
//            @RequestParam(required = false) boolean seasonal,
//            @RequestParam(required = false) boolean nonveg,
//            @RequestParam(required = false) String food_category,
//            @PathVariable Long restaurantId,
//            @RequestHeader("Authorization") String jwt) throws Exception {
//        User user = userService.findUserByJwtToken(jwt);
//        List<Food> foods = foodService.getRestaurantsFood(restaurantId, vegetarian, nonveg, seasonal, food_category);
//        return new ResponseEntity<>(foods, HttpStatus.OK);
//    }
        @GetMapping("/restaurant/{restaurantId}")
        public ResponseEntity<List<Food>> getRestaurantFood(
                @RequestParam(required = false) boolean vegetarian,
                @RequestParam(required = false) boolean seasonal,
                @RequestParam(required = false) boolean nonveg,
                @RequestParam(required = false) String food_category,
                @PathVariable Long restaurantId,
                @RequestHeader("Authorization") String jwt) {
            try {
                User user = userService.findUserByJwtToken(jwt);
                List<Food> foods = foodService.getRestaurantsFood(restaurantId, vegetarian, nonveg, seasonal, food_category);
                return new ResponseEntity<>(foods, HttpStatus.OK);
            } catch (Exception e) {
                return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

}

