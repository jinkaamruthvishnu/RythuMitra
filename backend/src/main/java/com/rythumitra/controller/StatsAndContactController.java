package com.rythumitra.controller;

import com.rythumitra.dto.ContactDtos.ContactInquiryRequest;
import com.rythumitra.model.ContactInquiry;
import com.rythumitra.model.CropStatus;
import com.rythumitra.model.RequestStatus;
import com.rythumitra.model.Role;
import com.rythumitra.repository.ContactInquiryRepository;
import com.rythumitra.repository.CropRepository;
import com.rythumitra.repository.PurchaseRequestRepository;
import com.rythumitra.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class StatsAndContactController {

    private final UserRepository userRepository;
    private final CropRepository cropRepository;
    private final PurchaseRequestRepository purchaseRequestRepository;
    private final ContactInquiryRepository contactInquiryRepository;

    public StatsAndContactController(UserRepository userRepository,
                                     CropRepository cropRepository,
                                     PurchaseRequestRepository purchaseRequestRepository,
                                     ContactInquiryRepository contactInquiryRepository) {
        this.userRepository = userRepository;
        this.cropRepository = cropRepository;
        this.purchaseRequestRepository = purchaseRequestRepository;
        this.contactInquiryRepository = contactInquiryRepository;
    }

    @GetMapping("/stats/public")
    public ResponseEntity<Map<String, Object>> publicStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("farmersCount", userRepository.countByRole(Role.FARMER));
        stats.put("ownersCount", userRepository.countByRole(Role.OWNER));
        stats.put("activeCropsCount", cropRepository.countByStatusNot(CropStatus.SOLD_OUT));
        stats.put("directDealsCount", purchaseRequestRepository.countByStatusIn(
                Arrays.asList(RequestStatus.ACCEPTED, RequestStatus.COMPLETED)
        ));
        return ResponseEntity.ok(stats);
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> submitContact(@Valid @RequestBody ContactInquiryRequest req) {
        ContactInquiry inquiry = new ContactInquiry();
        inquiry.setName(req.getName().trim());
        inquiry.setEmail(req.getEmail().trim());
        inquiry.setPhone(req.getPhone() != null ? req.getPhone().trim() : null);
        inquiry.setRole(req.getRole() != null ? req.getRole().trim() : "Visitor");
        inquiry.setSubject(req.getSubject() != null ? req.getSubject().trim() : "General Inquiry");
        inquiry.setMessage(req.getMessage().trim());
        contactInquiryRepository.save(inquiry);

        Map<String, String> res = new HashMap<>();
        res.put("message", "Thank you for contacting RythuMitra! Our agricultural support team will reach out shortly.");
        return ResponseEntity.ok(res);
    }
}
