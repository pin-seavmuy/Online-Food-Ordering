package com.latatouille.service;

import com.latatouille.model.Category;
import com.latatouille.model.Food;
import com.latatouille.model.Restaurant;
import com.latatouille.request.CreateFoodRequest;

import java.util.List;

public interface FoodService {

    public Food createFood(CreateFoodRequest req, Category category, Restaurant restaurant);

    void deleteFood(Long foodId) throws Exception;

    public List<Food> getRestaurantsFood(Long restaurantId,
                                         boolean isVegetarian,
                                         boolean isNonveg,
                                         boolean isSeasonal,
                                         String foodCategory
    ) throws Exception;

    public List<Food> searchFood(String keyword) throws Exception;
    public Food findFoodById(Long foodId) throws Exception;

    public Food updateAvailibilityStatus(Long foodId) throws Exception;
}
