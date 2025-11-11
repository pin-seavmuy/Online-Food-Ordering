package com.latatouille.controller;

import com.latatouille.model.Category;
import com.latatouille.model.User;
import com.latatouille.service.CategoryService;
import com.latatouille.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

//@RestController("/api")
//public class CategoryController {
//
//    @Autowired
//    private CategoryService categoryService;
//
//    @Autowired
//    private UserService userService;
//
//    @PostMapping("/admin/category")
//    public ResponseEntity<Category> createCategory(@RequestBody Category category,
//                                                   @RequestHeader("Authorization") String jwt) throws Exception {
//        User user = userService.findUserByJwtToken(jwt);
//
//        Category createdCategory = categoryService.createCategory(category.getName(), user.getId());
//
//        return new ResponseEntity<>(createdCategory, HttpStatus.CREATED);
//    }
//
//    @GetMapping("/category/restaurant")
//    public ResponseEntity<List<Category>> getRestaurantCategory(
//                                                   @RequestHeader("Authorization") String jwt) throws Exception {
//        User user = userService.findUserByJwtToken(jwt);
//
//        List<Category> categories = categoryService.findCategoryByRestaurantId(user.getId());
//
//        return new ResponseEntity<>(categories, HttpStatus.CREATED);
//    }
//
//}


@RestController
@RequestMapping("/api") // Define the base path for the controller
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @Autowired
    private UserService userService;

    @PostMapping("/admin/category")
    public ResponseEntity<Category> createCategory(@RequestBody Category category,
                                                   @RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);

        Category createdCategory = categoryService.createCategory(category.getName(), user.getId());

        return new ResponseEntity<>(createdCategory, HttpStatus.CREATED);
    }

    @GetMapping("/category/restaurant/{id}")
    public ResponseEntity<List<Category>> getRestaurantCategory(
            @PathVariable Long id,
            @RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);

        List<Category> categories = categoryService.findCategoryByRestaurantId(id);

        return new ResponseEntity<>(categories, HttpStatus.OK); // Change HttpStatus.CREATED to HttpStatus.OK
    }

}
