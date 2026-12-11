package com.rythumitra.dto;

import com.rythumitra.model.Message;
import com.rythumitra.model.Role;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.time.LocalDateTime;

public class MessageDtos {

    public static class SendMessageRequest {
        @NotNull(message = "Receiver ID is required")
        private Long receiverId;

        private Long cropId;
        private Long purchaseRequestId;

        @NotBlank(message = "Message content cannot be empty")
        private String content;

        public Long getReceiverId() { return receiverId; }
        public void setReceiverId(Long receiverId) { this.receiverId = receiverId; }
        public Long getCropId() { return cropId; }
        public void setCropId(Long cropId) { this.cropId = cropId; }
        public Long getPurchaseRequestId() { return purchaseRequestId; }
        public void setPurchaseRequestId(Long purchaseRequestId) { this.purchaseRequestId = purchaseRequestId; }
        public String getContent() { return content; }
        public void setContent(String content) { this.content = content; }
    }

    public static class MessageResponse {
        private Long id;
        private Long cropId;
        private String cropName;
        private Long purchaseRequestId;
        private Long senderId;
        private String senderName;
        private Role senderRole;
        private Long receiverId;
        private String receiverName;
        private String content;
        private Boolean isRead;
        private LocalDateTime createdAt;

        public static MessageResponse from(Message m) {
            MessageResponse dto = new MessageResponse();
            dto.id = m.getId();
            dto.cropId = m.getCrop() != null ? m.getCrop().getId() : null;
            dto.cropName = m.getCrop() != null ? m.getCrop().getName() : null;
            dto.purchaseRequestId = m.getPurchaseRequest() != null ? m.getPurchaseRequest().getId() : null;
            dto.senderId = m.getSender().getId();
            dto.senderName = m.getSender().getFullName();
            dto.senderRole = m.getSender().getRole();
            dto.receiverId = m.getReceiver().getId();
            dto.receiverName = m.getReceiver().getFullName();
            dto.content = m.getContent();
            dto.isRead = m.getIsRead();
            dto.createdAt = m.getCreatedAt();
            return dto;
        }

        public Long getId() { return id; }
        public Long getCropId() { return cropId; }
        public String getCropName() { return cropName; }
        public Long getPurchaseRequestId() { return purchaseRequestId; }
        public Long getSenderId() { return senderId; }
        public String getSenderName() { return senderName; }
        public Role getSenderRole() { return senderRole; }
        public Long getReceiverId() { return receiverId; }
        public String getReceiverName() { return receiverName; }
        public String getContent() { return content; }
        public Boolean getIsRead() { return isRead; }
        public LocalDateTime getCreatedAt() { return createdAt; }
    }

    public static class ConversationThreadDto {
        private Long peerId;
        private String peerName;
        private Role peerRole;
        private String peerBusinessName;
        private String peerLocation;
        private String peerPhone;
        private String lastMessage;
        private LocalDateTime lastMessageAt;
        private long unreadCount;
        private Long lastCropId;
        private String lastCropName;

        public Long getPeerId() { return peerId; }
        public void setPeerId(Long peerId) { this.peerId = peerId; }
        public String getPeerName() { return peerName; }
        public void setPeerName(String peerName) { this.peerName = peerName; }
        public Role getPeerRole() { return peerRole; }
        public void setPeerRole(Role peerRole) { this.peerRole = peerRole; }
        public String getPeerBusinessName() { return peerBusinessName; }
        public void setPeerBusinessName(String peerBusinessName) { this.peerBusinessName = peerBusinessName; }
        public String getPeerLocation() { return peerLocation; }
        public void setPeerLocation(String peerLocation) { this.peerLocation = peerLocation; }
        public String getPeerPhone() { return peerPhone; }
        public void setPeerPhone(String peerPhone) { this.peerPhone = peerPhone; }
        public String getLastMessage() { return lastMessage; }
        public void setLastMessage(String lastMessage) { this.lastMessage = lastMessage; }
        public LocalDateTime getLastMessageAt() { return lastMessageAt; }
        public void setLastMessageAt(LocalDateTime lastMessageAt) { this.lastMessageAt = lastMessageAt; }
        public long getUnreadCount() { return unreadCount; }
        public void setUnreadCount(long unreadCount) { this.unreadCount = unreadCount; }
        public Long getLastCropId() { return lastCropId; }
        public void setLastCropId(Long lastCropId) { this.lastCropId = lastCropId; }
        public String getLastCropName() { return lastCropName; }
        public void setLastCropName(String lastCropName) { this.lastCropName = lastCropName; }
    }
}
