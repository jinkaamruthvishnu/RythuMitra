package com.rythumitra.controller;

import com.rythumitra.dto.CropDtos.CropResponse;
import com.rythumitra.service.CropService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/crops")
public class CropController {

    private final CropService cropService;

    public CropController(CropService cropService) {
        this.cropService = cropService;
    }

    @GetMapping
    public ResponseEntity<List<CropResponse>> browseCrops(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            Authentication authentication) {
        boolean authenticated = authentication != null && authentication.isAuthenticated();
        return ResponseEntity.ok(cropService.browseCrops(search, category, location, minPrice, maxPrice, authenticated));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CropResponse> getCrop(@PathVariable Long id, Authentication authentication) {
        boolean authenticated = authentication != null && authentication.isAuthenticated();
        return ResponseEntity.ok(cropService.getCropById(id, authenticated));
    }
}
