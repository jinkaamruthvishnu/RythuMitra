package com.rythumitra.repository;

import com.rythumitra.model.Crop;
import com.rythumitra.model.CropStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CropRepository extends JpaRepository<Crop, Long> {

    List<Crop> findByFarmerIdOrderByCreatedAtDesc(Long farmerId);

    List<Crop> findAllByOrderByCreatedAtDesc();

    long countByStatusNot(CropStatus status);

    @Query("SELECT c FROM Crop c WHERE " +
           "(:search IS NULL OR LOWER(c.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "   OR LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "   OR LOWER(c.farmer.fullName) LIKE LOWER(CONCAT('%', :search, '%'))) " +
           "AND (:category IS NULL OR :category = 'All' OR LOWER(c.category) = LOWER(:category)) " +
           "AND (:location IS NULL OR LOWER(c.location) LIKE LOWER(CONCAT('%', :location, '%'))) " +
           "AND (:minPrice IS NULL OR c.pricePerUnit >= :minPrice) " +
           "AND (:maxPrice IS NULL OR c.pricePerUnit <= :maxPrice) " +
           "ORDER BY c.createdAt DESC")
    List<Crop> searchCrops(@Param("search") String search,
                           @Param("category") String category,
                           @Param("location") String location,
                           @Param("minPrice") Double minPrice,
                           @Param("maxPrice") Double maxPrice);
}
