package com.rythumitra.controller;

import com.rythumitra.dto.PurchaseRequestDtos.CreatePurchaseRequest;
import com.rythumitra.dto.PurchaseRequestDtos.PurchaseRequestResponse;
import com.rythumitra.model.PurchaseRequest;
import com.rythumitra.model.RequestStatus;
import com.rythumitra.model.User;
import com.rythumitra.repository.MessageRepository;
import com.rythumitra.repository.PurchaseRequestRepository;
import com.rythumitra.service.AuthService;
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
@RequestMapping("/api/owner")
public class OwnerController {

    private final AuthService authService;
    private final PurchaseRequestService purchaseRequestService;
    private final PurchaseRequestRepository purchaseRequestRepository;
    private final MessageRepository messageRepository;

    public OwnerController(AuthService authService,
                           PurchaseRequestService purchaseRequestService,
                           PurchaseRequestRepository purchaseRequestRepository,
                           MessageRepository messageRepository) {
        this.authService = authService;
        this.purchaseRequestService = purchaseRequestService;
        this.purchaseRequestRepository = purchaseRequestRepository;
        this.messageRepository = messageRepository;
    }

    @GetMapping("/requests")
    public ResponseEntity<List<PurchaseRequestResponse>> myRequests(Authentication authentication) {
        User owner = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(purchaseRequestService.getOwnerRequests(owner.getId()));
    }

    @PostMapping("/requests")
    public ResponseEntity<PurchaseRequestResponse> createRequest(@Valid @RequestBody CreatePurchaseRequest req,
                                                                 Authentication authentication) {
        User owner = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(purchaseRequestService.createRequest(req, owner));
    }

    @PatchMapping("/requests/{id}/cancel")
    public ResponseEntity<PurchaseRequestResponse> cancelRequest(@PathVariable Long id,
                                                                 Authentication authentication) {
        User owner = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(purchaseRequestService.cancelByOwner(id, owner));
    }

    @PostMapping("/notifications/mark-read")
    public ResponseEntity<Map<String, String>> markRead(Authentication authentication) {
        User owner = authService.getCurrentUser(authentication);
        List<PurchaseRequest> list = purchaseRequestRepository.findByOwnerIdOrderByCreatedAtDesc(owner.getId());
        for (PurchaseRequest pr : list) {
            if (Boolean.FALSE.equals(pr.getOwnerRead())) {
                pr.setOwnerRead(true);
            }
        }
        purchaseRequestRepository.saveAll(list);
        return ResponseEntity.ok(Collections.singletonMap("message", "Notifications marked as read"));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> stats(Authentication authentication) {
        User owner = authService.getCurrentUser(authentication);
        List<PurchaseRequest> myRequests = purchaseRequestRepository.findByOwnerIdOrderByCreatedAtDesc(owner.getId());

        long pending = myRequests.stream().filter(r -> r.getStatus() == RequestStatus.PENDING).count();
        long accepted = myRequests.stream()
                .filter(r -> r.getStatus() == RequestStatus.ACCEPTED || r.getStatus() == RequestStatus.COMPLETED)
                .count();
        double totalSpend = myRequests.stream()
                .filter(r -> r.getStatus() == RequestStatus.ACCEPTED || r.getStatus() == RequestStatus.COMPLETED)
                .mapToDouble(PurchaseRequest::getTotalAmount)
                .sum();
        long unreadUpdates = purchaseRequestRepository.countByOwnerIdAndOwnerReadFalse(owner.getId());
        long unreadMessages = messageRepository.countByReceiverIdAndIsReadFalse(owner.getId());

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRequests", myRequests.size());
        stats.put("pendingRequests", pending);
        stats.put("acceptedOrders", accepted);
        stats.put("totalSpend", Math.round(totalSpend * 100.0) / 100.0);
        stats.put("unreadUpdates", unreadUpdates);
        stats.put("unreadMessages", unreadMessages);
        return ResponseEntity.ok(stats);
    }
}
