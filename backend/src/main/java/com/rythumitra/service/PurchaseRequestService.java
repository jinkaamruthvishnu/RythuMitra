package com.rythumitra.service;

import com.rythumitra.dto.PurchaseRequestDtos.CreatePurchaseRequest;
import com.rythumitra.dto.PurchaseRequestDtos.PurchaseRequestResponse;
import com.rythumitra.model.Crop;
import com.rythumitra.model.CropStatus;
import com.rythumitra.model.PurchaseRequest;
import com.rythumitra.model.RequestStatus;
import com.rythumitra.model.User;
import com.rythumitra.repository.CropRepository;
import com.rythumitra.repository.PurchaseRequestRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PurchaseRequestService {

    private final PurchaseRequestRepository purchaseRequestRepository;
    private final CropRepository cropRepository;

    public PurchaseRequestService(PurchaseRequestRepository purchaseRequestRepository,
                                  CropRepository cropRepository) {
        this.purchaseRequestRepository = purchaseRequestRepository;
        this.cropRepository = cropRepository;
    }

    @Transactional
    public PurchaseRequestResponse createRequest(CreatePurchaseRequest req, User owner) {
        Crop crop = cropRepository.findById(req.getCropId())
                .orElseThrow(() -> new IllegalArgumentException("Crop listing not found"));

        if (crop.getStatus() == CropStatus.SOLD_OUT || crop.getQuantity() <= 0) {
            throw new IllegalArgumentException("This crop is currently sold out");
        }
        if (req.getRequestedQuantity() > crop.getQuantity()) {
            throw new IllegalArgumentException(
                    "Requested quantity exceeds available stock (" + crop.getQuantity() + " " + crop.getUnit() + ")"
            );
        }

        double price = req.getOfferedPricePerUnit() != null
                ? req.getOfferedPricePerUnit()
                : crop.getPricePerUnit();

        PurchaseRequest pr = new PurchaseRequest();
        pr.setCrop(crop);
        pr.setOwner(owner);
        pr.setFarmer(crop.getFarmer());
        pr.setRequestedQuantity(req.getRequestedQuantity());
        pr.setUnit(crop.getUnit());
        pr.setOfferedPricePerUnit(price);
        pr.setTotalAmount(Math.round(req.getRequestedQuantity() * price * 100.0) / 100.0);
        pr.setDeliveryLocation(req.getDeliveryLocation() != null && !req.getDeliveryLocation().trim().isEmpty()
                ? req.getDeliveryLocation().trim()
                : owner.getLocation());
        pr.setMessage(req.getMessage() != null ? req.getMessage().trim() : "");
        pr.setStatus(RequestStatus.PENDING);
        pr.setFarmerRead(false);
        pr.setOwnerRead(true);

        PurchaseRequest saved = purchaseRequestRepository.save(pr);
        return PurchaseRequestResponse.from(saved);
    }

    public List<PurchaseRequestResponse> getFarmerRequests(Long farmerId) {
        return purchaseRequestRepository.findByFarmerIdOrderByCreatedAtDesc(farmerId)
                .stream()
                .map(PurchaseRequestResponse::from)
                .collect(Collectors.toList());
    }

    public List<PurchaseRequestResponse> getOwnerRequests(Long ownerId) {
        return purchaseRequestRepository.findByOwnerIdOrderByCreatedAtDesc(ownerId)
                .stream()
                .map(PurchaseRequestResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public PurchaseRequestResponse updateStatusByFarmer(Long requestId, RequestStatus newStatus, User farmer) {
        PurchaseRequest pr = purchaseRequestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Purchase request not found"));
        if (!pr.getFarmer().getId().equals(farmer.getId())) {
            throw new AccessDeniedException("You can only manage purchase requests for your own crops");
        }
        if (pr.getStatus() == RequestStatus.CANCELLED) {
            throw new IllegalArgumentException("This request was cancelled by the buyer");
        }

        RequestStatus oldStatus = pr.getStatus();
        if (newStatus == RequestStatus.ACCEPTED && oldStatus == RequestStatus.PENDING) {
            Crop crop = pr.getCrop();
            double remaining = crop.getQuantity() - pr.getRequestedQuantity();
            if (remaining < 0) {
                throw new IllegalArgumentException("Not enough crop stock remaining to accept this order");
            }
            crop.setQuantity(remaining);
            crop.refreshStatusFromQuantity();
            cropRepository.save(crop);
        } else if (newStatus == RequestStatus.REJECTED && oldStatus == RequestStatus.ACCEPTED) {
            Crop crop = pr.getCrop();
            crop.setQuantity(crop.getQuantity() + pr.getRequestedQuantity());
            crop.refreshStatusFromQuantity();
            cropRepository.save(crop);
        }

        pr.setStatus(newStatus);
        pr.setFarmerRead(true);
        pr.setOwnerRead(false);
        PurchaseRequest saved = purchaseRequestRepository.save(pr);
        return PurchaseRequestResponse.from(saved);
    }

    @Transactional
    public PurchaseRequestResponse cancelByOwner(Long requestId, User owner) {
        PurchaseRequest pr = purchaseRequestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Purchase request not found"));
        if (!pr.getOwner().getId().equals(owner.getId())) {
            throw new AccessDeniedException("You can only cancel your own purchase requests");
        }
        if (pr.getStatus() != RequestStatus.PENDING) {
            throw new IllegalArgumentException("Only pending purchase requests can be cancelled");
        }
        pr.setStatus(RequestStatus.CANCELLED);
        pr.setFarmerRead(false);
        pr.setOwnerRead(true);
        return PurchaseRequestResponse.from(purchaseRequestRepository.save(pr));
    }
}
