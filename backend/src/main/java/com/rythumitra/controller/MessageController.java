package com.rythumitra.controller;

import com.rythumitra.dto.MessageDtos.ConversationThreadDto;
import com.rythumitra.dto.MessageDtos.MessageResponse;
import com.rythumitra.dto.MessageDtos.SendMessageRequest;
import com.rythumitra.model.User;
import com.rythumitra.service.AuthService;
import com.rythumitra.service.MessageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final AuthService authService;
    private final MessageService messageService;

    public MessageController(AuthService authService, MessageService messageService) {
        this.authService = authService;
        this.messageService = messageService;
    }

    @GetMapping("/threads")
    public ResponseEntity<List<ConversationThreadDto>> threads(Authentication authentication) {
        User currentUser = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(messageService.getThreads(currentUser));
    }

    @GetMapping("/with/{peerId}")
    public ResponseEntity<List<MessageResponse>> conversation(@PathVariable Long peerId,
                                                              Authentication authentication) {
        User currentUser = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(messageService.getConversation(currentUser, peerId));
    }

    @PostMapping
    public ResponseEntity<MessageResponse> send(@Valid @RequestBody SendMessageRequest req,
                                                Authentication authentication) {
        User currentUser = authService.getCurrentUser(authentication);
        return ResponseEntity.ok(messageService.sendMessage(req, currentUser));
    }
}
