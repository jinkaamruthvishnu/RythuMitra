package com.rythumitra;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class RythuMitraApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void fullMarketplaceFlowWorks() throws Exception {
        // 1. Register a new Farmer
        Map<String, Object> farmerReg = new HashMap<>();
        farmerReg.put("fullName", "Test Farmer");
        farmerReg.put("email", "testfarmer@rythumitra.com");
        farmerReg.put("password", "secret123");
        farmerReg.put("phone", "9876543210");
        farmerReg.put("role", "FARMER");
        farmerReg.put("location", "Guntur, AP");
        farmerReg.put("businessName", "Green Acres");

        MvcResult farmerResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(farmerReg)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.role").value("FARMER"))
                .andReturn();

        String farmerToken = objectMapper.readTree(farmerResult.getResponse().getContentAsString())
                .get("token").asText();

        // 2. Farmer creates a crop listing
        Map<String, Object> cropReq = new HashMap<>();
        cropReq.put("name", "Organic Okra");
        cropReq.put("category", "Vegetables");
        cropReq.put("quantity", 500.0);
        cropReq.put("unit", "kg");
        cropReq.put("pricePerUnit", 35.0);
        cropReq.put("location", "Guntur, AP");
        cropReq.put("harvestDate", LocalDate.now().toString());
        cropReq.put("description", "Fresh morning harvest");

        MvcResult cropResult = mockMvc.perform(post("/api/farmer/crops")
                        .header("Authorization", "Bearer " + farmerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(cropReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Organic Okra"))
                .andReturn();

        long cropId = objectMapper.readTree(cropResult.getResponse().getContentAsString())
                .get("id").asLong();

        // 3. Register an Owner
        Map<String, Object> ownerReg = new HashMap<>();
        ownerReg.put("fullName", "Test Supermarket");
        ownerReg.put("email", "testowner@rythumitra.com");
        ownerReg.put("password", "secret123");
        ownerReg.put("phone", "9123456780");
        ownerReg.put("role", "OWNER");
        ownerReg.put("location", "Vijayawada, AP");
        ownerReg.put("businessName", "City Fresh Mart");
        ownerReg.put("businessType", "Supermarket");

        MvcResult ownerResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(ownerReg)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.role").value("OWNER"))
                .andReturn();

        String ownerToken = objectMapper.readTree(ownerResult.getResponse().getContentAsString())
                .get("token").asText();

        // 4. Owner browses crops & sends purchase request
        mockMvc.perform(get("/api/crops?search=Okra")
                        .header("Authorization", "Bearer " + ownerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Organic Okra"));

        Map<String, Object> prReq = new HashMap<>();
        prReq.put("cropId", cropId);
        prReq.put("requestedQuantity", 100.0);
        prReq.put("message", "Deliver tomorrow");

        MvcResult prResult = mockMvc.perform(post("/api/owner/requests")
                        .header("Authorization", "Bearer " + ownerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(prReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.totalAmount").value(3500.0))
                .andReturn();

        long requestId = objectMapper.readTree(prResult.getResponse().getContentAsString())
                .get("id").asLong();

        // 5. Farmer accepts request & verifies remaining quantity deducted
        Map<String, String> statusUpdate = new HashMap<>();
        statusUpdate.put("status", "ACCEPTED");

        mockMvc.perform(patch("/api/farmer/requests/" + requestId + "/status")
                        .header("Authorization", "Bearer " + farmerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(statusUpdate)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACCEPTED"));

        MvcResult updatedCrop = mockMvc.perform(get("/api/crops/" + cropId))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode cropNode = objectMapper.readTree(updatedCrop.getResponse().getContentAsString());
        assert cropNode.get("quantity").asDouble() == 400.0;
    }
}
