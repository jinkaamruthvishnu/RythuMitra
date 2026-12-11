package com.rythumitra.service;

import com.rythumitra.dto.MessageDtos.ConversationThreadDto;
import com.rythumitra.dto.MessageDtos.MessageResponse;
import com.rythumitra.dto.MessageDtos.SendMessageRequest;
import com.rythumitra.model.Crop;
import com.rythumitra.model.Message;
import com.rythumitra.model.PurchaseRequest;
import com.rythumitra.model.User;
import com.rythumitra.repository.CropRepository;
import com.rythumitra.repository.MessageRepository;
import com.rythumitra.repository.PurchaseRequestRepository;
import com.rythumitra.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final CropRepository cropRepository;
    private final PurchaseRequestRepository purchaseRequestRepository;

    public MessageService(MessageRepository messageRepository,
                          UserRepository userRepository,
                          CropRepository cropRepository,
                          PurchaseRequestRepository purchaseRequestRepository) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.cropRepository = cropRepository;
        this.purchaseRequestRepository = purchaseRequestRepository;
    }

    @Transactional
    public MessageResponse sendMessage(SendMessageRequest req, User sender) {
        if (sender.getId().equals(req.getReceiverId())) {
            throw new IllegalArgumentException("Cannot send message to yourself");
        }
        User receiver = userRepository.findById(req.getReceiverId())
                .orElseThrow(() -> new IllegalArgumentException("Recipient user not found"));

        Message message = new Message();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(req.getContent().trim());
        message.setIsRead(false);

        if (req.getCropId() != null) {
            Crop crop = cropRepository.findById(req.getCropId()).orElse(null);
            message.setCrop(crop);
        }
        if (req.getPurchaseRequestId() != null) {
            PurchaseRequest pr = purchaseRequestRepository.findById(req.getPurchaseRequestId()).orElse(null);
            message.setPurchaseRequest(pr);
        }

        return MessageResponse.from(messageRepository.save(message));
    }

    @Transactional
    public List<MessageResponse> getConversation(User currentUser, Long peerId) {
        List<Message> unread = messageRepository.findBySenderIdAndReceiverIdAndIsReadFalse(peerId, currentUser.getId());
        if (!unread.isEmpty()) {
            for (Message m : unread) {
                m.setIsRead(true);
            }
            messageRepository.saveAll(unread);
        }

        return messageRepository.findConversation(currentUser.getId(), peerId)
                .stream()
                .map(MessageResponse::from)
                .collect(Collectors.toList());
    }

    public List<ConversationThreadDto> getThreads(User currentUser) {
        List<Message> all = messageRepository.findAllForUser(currentUser.getId());
        Map<Long, ConversationThreadDto> threadMap = new LinkedHashMap<>();

        for (Message m : all) {
            User peer = m.getSender().getId().equals(currentUser.getId()) ? m.getReceiver() : m.getSender();
            ConversationThreadDto thread = threadMap.get(peer.getId());
            if (thread == null) {
                thread = new ConversationThreadDto();
                thread.setPeerId(peer.getId());
                thread.setPeerName(peer.getFullName());
                thread.setPeerRole(peer.getRole());
                thread.setPeerBusinessName(peer.getBusinessName());
                thread.setPeerLocation(peer.getLocation());
                thread.setPeerPhone(peer.getPhone());
                thread.setLastMessage(m.getContent());
                thread.setLastMessageAt(m.getCreatedAt());
                if (m.getCrop() != null) {
                    thread.setLastCropId(m.getCrop().getId());
                    thread.setLastCropName(m.getCrop().getName());
                }
                thread.setUnreadCount(0);
                threadMap.put(peer.getId(), thread);
            }
            if (m.getReceiver().getId().equals(currentUser.getId()) && Boolean.FALSE.equals(m.getIsRead())) {
                thread.setUnreadCount(thread.getUnreadCount() + 1);
            }
        }
        return new ArrayList<>(threadMap.values());
    }
}
