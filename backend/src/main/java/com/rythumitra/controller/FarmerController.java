package com.rythumitra.controller;

import com.rythumitra.dto.CropDtos.CropRequest;
import com.rythumitra.dto.CropDtos.CropResponse;
import com.rythumitra.dto.PurchaseRequestDtos.PurchaseRequestResponse;
import com.rythumitra.dto.PurchaseRequestDtos.UpdateRequestStatus;
import com.rythumitra.model.Crop;
import com.rythumitra.model.CropStatus;
import com.rythumitra.model.PurchaseRequest;
import com.rythumitra.model.RequestStatus;
import com.rythumitra.model.User;
import com.rythumitra.repository.CropRepository;
import com.rythumitra.repository.MessageRepository;
import com.rythumitra.repository.PurchaseRequestRepository;
import com.rythumitra.service.AuthService;
import com.rythumitra.service.CropService;
import com.rythumitra.service.PurchaseRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/farmer")
public class FarmerController {

    private final AuthService authService;
    private final CropService cropService;
    private final PurchaseRequestService purchaseRequestService;
    private final CropRepository cropRepository;
    private final PurchaseRequestRepository purchaseRequestRepository;
    private final MessageRepository messageRepository;

    public FarmerController(AuthService authService,
                            CropService cropService,
                            PurchaseRequestService purchaseRequestService,
                            CropRepository cropRepository,
                            PurchaseRequestRepository purchaseRequestRepository,
                            MessageRepository messageRepository) {
        this.authService = authService;
        this.cropService = cropService;
        this.purchaseRequestService = purchaseRequestService;
        this.cropRepository = cropRepository;
        this.purchaseRequestRepository = purchaseRequestRepository;
        this.messageRepository = messageRepository;
    }

    @GetMapping("/crops")
    public ResponseEntity<List<CropResponse>> myCrops(Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(cropService.getFarmerCrops(farmer.getId()));
    }

    @PostMapping("/crops")
    public ResponseEntity<CropResponse> createCrop(@Valid @RequestBody CropRequest req,
                                                   Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(cropService.createCrop(req, farmer));
    }

    @PutMapping("/crops/{id}")
    public ResponseEntity<CropResponse> updateCrop(@PathVariable Long id,
                                                   @Valid @RequestBody CropRequest req,
                                                   Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(cropService.updateCrop(id, req, farmer));
    }

    @DeleteMapping("/crops/{id}")
    public ResponseEntity<Map<String, String>> deleteCrop(@PathVariable Long id,
                                                          Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        cropService.deleteCrop(id, farmer);
        return ResponseEntity.ok(Collections.singletonMap("message", "Crop listing deleted successfully"));
    }

    @GetMapping("/requests")
    public ResponseEntity<List<PurchaseRequestResponse>> myRequests(Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(purchaseRequestService.getFarmerRequests(farmer.getId()));
    }

    @PatchMapping("/requests/{id}/status")
    public ResponseEntity<PurchaseRequestResponse> updateRequestStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRequestStatus req,
            Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(purchaseRequestService.updateStatusByFarmer(id, req.getStatus(), farmer));
    }

    @PostMapping("/notifications/mark-read")
    public ResponseEntity<Map<String, String>> markRequestsRead(Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        List<PurchaseRequest> list = purchaseRequestRepository.findByFarmerIdOrderByCreatedAtDesc(farmer.getId());
        for (PurchaseRequest pr : list) {
            if (Boolean.FALSE.equals(pr.getFarmerRead())) {
                pr.setFarmerRead(true);
            }
        }
        purchaseRequestRepository.saveAll(list);
        return ResponseEntity.ok(Collections.singletonMap("message", "Notifications marked as read"));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> stats(Authentication authentication) {
        User farmer = authService.getCurrentUser(authentication);
        List<Crop> myCrops = cropRepository.findByFarmerIdOrderByCreatedAtDesc(farmer.getId());
        List<PurchaseRequest> myRequests = purchaseRequestRepository.findByFarmerIdOrderByCreatedAtDesc(farmer.getId());

        long activeListings = myCrops.stream().filter(c -> c.getStatus() != CropStatus.SOLD_OUT).count();
        long pendingRequests = myRequests.stream().filter(r -> r.getStatus() == RequestStatus.PENDING).count();
        long completedSales = myRequests.stream()
                .filter(r -> r.getStatus() == RequestStatus.ACCEPTED || r.getStatus() == RequestStatus.COMPLETED)
                .count();
        double totalRevenue = myRequests.stream()
                .filter(r -> r.getStatus() == RequestStatus.ACCEPTED || r.getStatus() == RequestStatus.COMPLETED)
                .mapToDouble(PurchaseRequest::getTotalAmount)
                .sum();
        long unreadRequests = purchaseRequestRepository.countByFarmerIdAndFarmerReadFalse(farmer.getId());
        long unreadMessages = messageRepository.countByReceiverIdAndIsReadFalse(farmer.getId());

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalListings", myCrops.size());
        stats.put("activeListings", activeListings);
        stats.put("totalRequests", myRequests.size());
        stats.put("pendingRequests", pendingRequests);
        stats.put("completedSales", completedSales);
        stats.put("totalRevenue", Math.round(totalRevenue * 100.0) / 100.0);
        stats.put("unreadRequests", unreadRequests);
        stats.put("unreadMessages", unreadMessages);
        return ResponseEntity.ok(stats);
    }
}
