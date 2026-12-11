package com.rythumitra.repository;

import com.rythumitra.model.PurchaseRequest;
import com.rythumitra.model.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PurchaseRequestRepository extends JpaRepository<PurchaseRequest, Long> {

    List<PurchaseRequest> findByFarmerIdOrderByCreatedAtDesc(Long farmerId);

    List<PurchaseRequest> findByOwnerIdOrderByCreatedAtDesc(Long ownerId);

    List<PurchaseRequest> findByCropIdOrderByCreatedAtDesc(Long cropId);

    long countByFarmerIdAndStatus(Long farmerId, RequestStatus status);

    long countByFarmerIdAndFarmerReadFalse(Long farmerId);

    long countByOwnerIdAndOwnerReadFalse(Long ownerId);

    long countByStatusIn(List<RequestStatus> statuses);
}
