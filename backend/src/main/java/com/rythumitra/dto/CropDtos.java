package com.rythumitra.dto;

import com.rythumitra.model.Crop;
import com.rythumitra.model.CropStatus;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;
import javax.validation.constraints.PositiveOrZero;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class CropDtos {

    public static class CropRequest {
        @NotBlank(message = "Crop name is required")
        private String name;

        @NotBlank(message = "Category is required")
        private String category;

        @NotNull(message = "Quantity is required")
        @PositiveOrZero(message = "Quantity cannot be negative")
        private Double quantity;

        @NotBlank(message = "Unit (kg or quintal) is required")
        private String unit;

        @NotNull(message = "Price per unit is required")
        @Positive(message = "Price must be greater than zero")
        private Double pricePerUnit;

        @NotBlank(message = "Location is required")
        private String location;

        @NotNull(message = "Harvest date is required")
        private LocalDate harvestDate;

        private String description;
        private String imageUrl;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        public Double getQuantity() { return quantity; }
        public void setQuantity(Double quantity) { this.quantity = quantity; }
        public String getUnit() { return unit; }
        public void setUnit(String unit) { this.unit = unit; }
        public Double getPricePerUnit() { return pricePerUnit; }
        public void setPricePerUnit(Double pricePerUnit) { this.pricePerUnit = pricePerUnit; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public LocalDate getHarvestDate() { return harvestDate; }
        public void setHarvestDate(LocalDate harvestDate) { this.harvestDate = harvestDate; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    }

    public static class CropResponse {
        private Long id;
        private String name;
        private String category;
        private Double quantity;
        private String unit;
        private Double pricePerUnit;
        private String location;
        private LocalDate harvestDate;
        private String description;
        private String imageUrl;
        private CropStatus status;
        private Long farmerId;
        private String farmerName;
        private String farmerLocation;
        private String farmerPhone;
        private String farmerEmail;
        private String farmName;
        private LocalDateTime createdAt;

        public static CropResponse from(Crop crop, boolean includeContact) {
            CropResponse dto = new CropResponse();
            dto.id = crop.getId();
            dto.name = crop.getName();
            dto.category = crop.getCategory();
            dto.quantity = crop.getQuantity();
            dto.unit = crop.getUnit();
            dto.pricePerUnit = crop.getPricePerUnit();
            dto.location = crop.getLocation();
            dto.harvestDate = crop.getHarvestDate();
            dto.description = crop.getDescription();
            dto.imageUrl = crop.getImageUrl();
            dto.status = crop.getStatus();
            dto.createdAt = crop.getCreatedAt();
            if (crop.getFarmer() != null) {
                dto.farmerId = crop.getFarmer().getId();
                dto.farmerName = crop.getFarmer().getFullName();
                dto.farmerLocation = crop.getFarmer().getLocation();
                dto.farmName = crop.getFarmer().getBusinessName();
                if (includeContact) {
                    dto.farmerPhone = crop.getFarmer().getPhone();
                    dto.farmerEmail = crop.getFarmer().getEmail();
                }
            }
            return dto;
        }

        public Long getId() { return id; }
        public String getName() { return name; }
        public String getCategory() { return category; }
        public Double getQuantity() { return quantity; }
        public String getUnit() { return unit; }
        public Double getPricePerUnit() { return pricePerUnit; }
        public String getLocation() { return location; }
        public LocalDate getHarvestDate() { return harvestDate; }
        public String getDescription() { return description; }
        public String getImageUrl() { return imageUrl; }
        public CropStatus getStatus() { return status; }
        public Long getFarmerId() { return farmerId; }
        public String getFarmerName() { return farmerName; }
        public String getFarmerLocation() { return farmerLocation; }
        public String getFarmerPhone() { return farmerPhone; }
        public String getFarmerEmail() { return farmerEmail; }
        public String getFarmName() { return farmName; }
        public LocalDateTime getCreatedAt() { return createdAt; }
    }
}
