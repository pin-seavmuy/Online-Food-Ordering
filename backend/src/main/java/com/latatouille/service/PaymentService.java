package com.latatouille.service;

import com.latatouille.model.Order;
import com.latatouille.response.PaymentResponse;
import com.stripe.exception.StripeException;
import lombok.Data;

public interface PaymentService {

    public PaymentResponse createPaymentLink(Order order) throws StripeException;
}
