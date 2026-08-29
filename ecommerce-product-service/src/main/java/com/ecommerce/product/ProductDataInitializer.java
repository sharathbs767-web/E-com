package com.ecommerce.product;

import com.ecommerce.product.entity.Product;
import com.ecommerce.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
@RequiredArgsConstructor
public class ProductDataInitializer {
    @Bean
    CommandLineRunner seedProducts(ProductRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }

            repository.saveAll(List.of(
                Product.builder()
                    .name("Minimal Leather Tote")
                    .description("A structured everyday tote with a clean, durable finish.")
                    .price(new BigDecimal("89.00"))
                    .stock(25)
                    .category("Bags")
                    .imageUrl("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80")
                    .build(),
                Product.builder()
                    .name("Classic Cotton Shirt")
                    .description("Soft cotton shirt designed for comfortable everyday wear.")
                    .price(new BigDecimal("49.00"))
                    .stock(40)
                    .category("Clothing")
                    .imageUrl("https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80")
                    .build(),
                Product.builder()
                    .name("Ceramic Desk Mug")
                    .description("Simple glazed ceramic mug for coffee, tea and slow mornings.")
                    .price(new BigDecimal("22.00"))
                    .stock(60)
                    .category("Home")
                    .imageUrl("https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80")
                    .build(),
                Product.builder()
                    .name("Everyday Sneakers")
                    .description("Lightweight low-profile sneakers for daily use.")
                    .price(new BigDecimal("79.00"))
                    .stock(18)
                    .category("Footwear")
                    .imageUrl("https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80")
                    .build()
            ));
        };
    }
}
