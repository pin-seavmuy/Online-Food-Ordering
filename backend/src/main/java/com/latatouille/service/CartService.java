package com.latatouille.service;

import com.latatouille.model.Cart;
import com.latatouille.model.CartItem;
import com.latatouille.model.User;
import com.latatouille.request.AddCartItemRequest;

public interface CartService {

    public CartItem addItemToCart(AddCartItemRequest req, String jwt) throws Exception;

    public CartItem updateCartItemQuantity(Long cartItemId, int quantity) throws Exception;

    public Cart resmoveItemFromCart(Long cartItemId, String jwt) throws Exception;

    public Long calculateCartTotals(Cart cart) throws Exception;

    public Cart findCartyById(Long id) throws Exception;

    public Cart findCartByUserId(Long userid) throws Exception;

    public Cart clearCart(Long userId) throws Exception;
}
