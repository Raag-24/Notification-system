// ===============================
// CONFIG
// ===============================
const API_BASE = "http://localhost:8080/api/notifications";
const userId = 1;

// ===============================
// ON PAGE LOAD
// ===============================
window.onload = function () {
    fetchNotifications();
};

// ===============================
// TRIGGER ADMIN / SYSTEM NOTIFICATION
// ===============================
function triggerNotification() {
    fetch(API_BASE, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: userId,
            title: "System Alert",
            message: "Please check your dashboard",
            type: "DASHBOARD",
            redirectUrl: "/dashboard"
        })
    })
        .then(response => response.json())
        .then(() => {
            playSound();
            fetchNotifications();
        })
        .catch(error => {
            console.error("Error triggering notification:", error);
        });
}

// ===============================
// FETCH NOTIFICATIONS (HISTORY)
// ===============================
function fetchNotifications() {
    fetch(`${API_BASE}/user/${userId}`)
        .then(response => response.json())
        .then(data => renderNotifications(data))
        .catch(error => {
            console.error("Error fetching notifications:", error);
        });
}

// ===============================
// RENDER NOTIFICATIONS IN UI
// ===============================
function renderNotifications(notifications) {
    const list = document.getElementById("notificationList");
    list.innerHTML = "";

    if (notifications.length === 0) {
        list.innerHTML = "<li>No notifications</li>";
        return;
    }

    notifications.forEach(notification => {
        const li = document.createElement("li");
        li.textContent = notification.title;

        if (!notification.read) {
            li.classList.add("unread");
        }

        li.onclick = function () {
            openNotification(notification);
        };

        list.appendChild(li);
    });
}

// ===============================
// OPEN NOTIFICATION (CLICK ACTION)
// ===============================
function openNotification(notification) {
    // Show navigation result
    document.getElementById("screenText").innerText =
        "Navigated to: " + notification.redirectUrl;

    // Mark as read
    fetch(`${API_BASE}/${notification.id}/read`, {
        method: "PUT"
    })
        .then(() => fetchNotifications())
        .catch(error => {
            console.error("Error marking notification as read:", error);
        });
}

// ===============================
// PLAY NOTIFICATION SOUND
// ===============================
function playSound() {
    const sound = document.getElementById("notifySound");
    if (sound) {
        sound.play().catch(() => {
            // Browser may block autoplay; safe to ignore
        });
    }
}
