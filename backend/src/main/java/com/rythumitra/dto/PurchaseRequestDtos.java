package com.rythumitra.dto;

import com.rythumitra.model.PurchaseRequest;
import com.rythumitra.model.RequestStatus;

import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;
import java.time.LocalDateTime;

public class PurchaseRequestDtos {

    public static class CreatePurchaseRequest {
        @NotNull(message = "Crop ID is required")
        private Long cropId;

        @NotNull(message = "Required quantity is required")
        @Positive(message = "Quantity must be greater than zero")
        private Double requestedQuantity;

        @Positive(message = "Offered price must be greater than zero")
        private Double offeredPricePerUnit;

        private String deliveryLocation;
        private String message;

        public Long getCropId() { return cropId; }
        public void setCropId(Long cropId) { this.cropId = cropId; }
        public Double getRequestedQuantity() { return requestedQuantity; }
        public void setRequestedQuantity(Double requestedQuantity) { this.requestedQuantity = requestedQuantity; }
        public Double getOfferedPricePerUnit() { return offeredPricePerUnit; }
        public void setOfferedPricePerUnit(Double offeredPricePerUnit) { this.offeredPricePerUnit = offeredPricePerUnit; }
        public String getDeliveryLocation() { return deliveryLocation; }
        public void setDeliveryLocation(String deliveryLocation) { this.deliveryLocation = deliveryLocation; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }

    public static class UpdateRequestStatus {
        @NotNull(message = "Status is required")
        private RequestStatus status;

        public RequestStatus getStatus() { return status; }
        public void setStatus(RequestStatus status) { this.status = status; }
    }

    public static class PurchaseRequestResponse {
        private Long id;
        private Long cropId;
        private String cropName;
        private String cropCategory;
        private String cropImageUrl;
        private Double cropPricePerUnit;
        private Double cropAvailableQuantity;
        private String unit;
        private Double requestedQuantity;
        private Double offeredPricePerUnit;
        private Double totalAmount;
        private String deliveryLocation;
        private String message;
        private RequestStatus status;
        private Boolean farmerRead;
        private Boolean ownerRead;
        private Long farmerId;
        private String farmerName;
        private String farmerPhone;
        private String farmerLocation;
        private Long ownerId;
        private String ownerName;
        private String ownerBusinessName;
        private String ownerBusinessType;
        private String ownerPhone;
        private String ownerEmail;
        private String ownerLocation;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public static PurchaseRequestResponse from(PurchaseRequest pr) {
            PurchaseRequestResponse dto = new PurchaseRequestResponse();
            dto.id = pr.getId();
            dto.cropId = pr.getCrop().getId();
            dto.cropName = pr.getCrop().getName();
            dto.cropCategory = pr.getCrop().getCategory();
            dto.cropImageUrl = pr.getCrop().getImageUrl();
            dto.cropPricePerUnit = pr.getCrop().getPricePerUnit();
            dto.cropAvailableQuantity = pr.getCrop().getQuantity();
            dto.unit = pr.getUnit();
            dto.requestedQuantity = pr.getRequestedQuantity();
            dto.offeredPricePerUnit = pr.getOfferedPricePerUnit();
            dto.totalAmount = pr.getTotalAmount();
            dto.deliveryLocation = pr.getDeliveryLocation();
            dto.message = pr.getMessage();
            dto.status = pr.getStatus();
            dto.farmerRead = pr.getFarmerRead();
            dto.ownerRead = pr.getOwnerRead();
            dto.farmerId = pr.getFarmer().getId();
            dto.farmerName = pr.getFarmer().getFullName();
            dto.farmerPhone = pr.getFarmer().getPhone();
            dto.farmerLocation = pr.getFarmer().getLocation();
            dto.ownerId = pr.getOwner().getId();
            dto.ownerName = pr.getOwner().getFullName();
            dto.ownerBusinessName = pr.getOwner().getBusinessName();
            dto.ownerBusinessType = pr.getOwner().getBusinessType();
            dto.ownerPhone = pr.getOwner().getPhone();
            dto.ownerEmail = pr.getOwner().getEmail();
            dto.ownerLocation = pr.getOwner().getLocation();
            dto.createdAt = pr.getCreatedAt();
            dto.updatedAt = pr.getUpdatedAt();
            return dto;
        }

        public Long getId() { return id; }
        public Long getCropId() { return cropId; }
        public String getCropName() { return cropName; }
        public String getCropCategory() { return cropCategory; }
        public String getCropImageUrl() { return cropImageUrl; }
        public Double getCropPricePerUnit() { return cropPricePerUnit; }
        public Double getCropAvailableQuantity() { return cropAvailableQuantity; }
        public String getUnit() { return unit; }
        public Double getRequestedQuantity() { return requestedQuantity; }
        public Double getOfferedPricePerUnit() { return offeredPricePerUnit; }
        public Double getTotalAmount() { return totalAmount; }
        public String getDeliveryLocation() { return deliveryLocation; }
        public String getMessage() { return message; }
        public RequestStatus getStatus() { return status; }
        public Boolean getFarmerRead() { return farmerRead; }
        public Boolean getOwnerRead() { return ownerRead; }
        public Long getFarmerId() { return farmerId; }
        public String getFarmerName() { return farmerName; }
        public String getFarmerPhone() { return farmerPhone; }
        public String getFarmerLocation() { return farmerLocation; }
        public Long getOwnerId() { return ownerId; }
        public String getOwnerName() { return ownerName; }
        public String getOwnerBusinessName() { return ownerBusinessName; }
        public String getOwnerBusinessType() { return ownerBusinessType; }
        public String getOwnerPhone() { return ownerPhone; }
        public String getOwnerEmail() { return ownerEmail; }
        public String getOwnerLocation() { return ownerLocation; }
        public LocalDateTime getCreatedAt() { return createdAt; }
        public LocalDateTime getUpdatedAt() { return updatedAt; }
    }
}
