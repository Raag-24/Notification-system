package com.notification.system.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Which user this notification belongs to
    private Long userId;

    // Short heading
    private String title;

    // Full message
    private String message;

    // Used for navigation logic
    // Example: PROFILE, ALERT, PAYMENT
    private String type;

    // Screen / route to open
    // Example: /profile, /payments
    private String redirectUrl;

    // Read / unread state
    private boolean isRead = false;

    // When notification was created
    private LocalDateTime createdAt = LocalDateTime.now();
}
