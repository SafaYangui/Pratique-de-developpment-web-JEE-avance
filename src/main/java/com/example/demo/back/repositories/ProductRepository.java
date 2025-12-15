package com.example.demo.back.repositories;
import com.example.demo.back.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product,Long> {

    List<Product> findByNameContainingIgnoreCase(String name);

    List<Product> findByQuantityIsLessThanEqual(Integer maxQuantity);
}
