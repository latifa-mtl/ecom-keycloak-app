package moutawakil.latifa.inventoryservice.repository;

import moutawakil.latifa.inventoryservice.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, String> {}
