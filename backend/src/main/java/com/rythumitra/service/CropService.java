package com.rythumitra.service;

import com.rythumitra.dto.CropDtos.CropRequest;
import com.rythumitra.dto.CropDtos.CropResponse;
import com.rythumitra.model.Crop;
import com.rythumitra.model.User;
import com.rythumitra.repository.CropRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CropService {

    private final CropRepository cropRepository;

    public CropService(CropRepository cropRepository) {
        this.cropRepository = cropRepository;
    }

    public List<CropResponse> browseCrops(String search,
                                        String category,
                                        String location,
                                        Double minPrice,
                                        Double maxPrice,
                                        boolean authenticated) {
        String s = trimToNull(search);
        String c = trimToNull(category);
        String l = trimToNull(location);
        return cropRepository.searchCrops(s, c, l, minPrice, maxPrice)
                .stream()
                .map(crop -> CropResponse.from(crop, authenticated))
                .collect(Collectors.toList());
    }

    public CropResponse getCropById(Long id, boolean authenticated) {
        Crop crop = cropRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Crop listing not found"));
        return CropResponse.from(crop, authenticated);
    }

    public List<CropResponse> getFarmerCrops(Long farmerId) {
        return cropRepository.findByFarmerIdOrderByCreatedAtDesc(farmerId)
                .stream()
                .map(crop -> CropResponse.from(crop, true))
                .collect(Collectors.toList());
    }

    public CropResponse createCrop(CropRequest req, User farmer) {
        Crop crop = new Crop();
        applyRequest(crop, req);
        crop.setFarmer(farmer);
        Crop saved = cropRepository.save(crop);
        return CropResponse.from(saved, true);
    }

    public CropResponse updateCrop(Long id, CropRequest req, User farmer) {
        Crop crop = cropRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Crop listing not found"));
        if (!crop.getFarmer().getId().equals(farmer.getId())) {
            throw new AccessDeniedException("You can only edit your own crop listings");
        }
        applyRequest(crop, req);
        Crop saved = cropRepository.save(crop);
        return CropResponse.from(saved, true);
    }

    public void deleteCrop(Long id, User farmer) {
        Crop crop = cropRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Crop listing not found"));
        if (!crop.getFarmer().getId().equals(farmer.getId())) {
            throw new AccessDeniedException("You can only delete your own crop listings");
        }
        cropRepository.delete(crop);
    }

    private void applyRequest(Crop crop, CropRequest req) {
        crop.setName(req.getName().trim());
        crop.setCategory(req.getCategory().trim());
        crop.setQuantity(req.getQuantity());
        String unit = req.getUnit().trim().toLowerCase();
        if (!unit.equals("kg") && !unit.equals("quintal")) {
            throw new IllegalArgumentException("Unit must be either 'kg' or 'quintal'");
        }
        crop.setUnit(unit);
        crop.setPricePerUnit(req.getPricePerUnit());
        crop.setLocation(req.getLocation().trim());
        crop.setHarvestDate(req.getHarvestDate());
        crop.setDescription(req.getDescription() != null ? req.getDescription().trim() : "");
        if (req.getImageUrl() != null && !req.getImageUrl().trim().isEmpty()) {
            crop.setImageUrl(req.getImageUrl().trim());
        } else if (crop.getImageUrl() == null || crop.getImageUrl().trim().isEmpty()) {
            crop.setImageUrl("/images/crops/default-crop.svg");
        }
        crop.refreshStatusFromQuantity();
    }

    private String trimToNull(String value) {
        if (value == null) return null;
        String t = value.trim();
        return t.isEmpty() ? null : t;
    }
}
