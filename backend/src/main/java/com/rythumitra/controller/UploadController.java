package com.rythumitra.controller;

import com.rythumitra.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Collections;
import java.util.Map;

@RestController
@RequestMapping("/api/uploads")
public class UploadController {

    private final FileStorageService fileStorageService;

    public UploadController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/crop-image")
    public ResponseEntity<Map<String, String>> uploadCropImage(@RequestParam("file") MultipartFile file) {
        String imageUrl = fileStorageService.storeCropImage(file);
        return ResponseEntity.ok(Collections.singletonMap("imageUrl", imageUrl));
    }
}
