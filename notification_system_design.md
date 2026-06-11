# Stage 1

## Notification System REST API Design

### Core Actions

1. Create Notification
2. Get User Notifications
3. Mark Notification as Read
4. Mark All Notifications as Read
5. Delete Notification
6. Real-Time Notification Delivery

### 1. Create Notification

**Endpoint**

POST /api/notifications

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body**

```json
{
  "userId": "12345",
  "type": "Placement",
  "title": "Placement Opportunity",
  "message": "CSX Corporation is hiring",
  "createdBy": "HR"
}
```

**Response (201 Created)**

```json
{
  "notificationId": "n001",
  "status": "success",
  "message": "Notification created successfully"
}
```
### 2. Get User Notifications

**Endpoint**

GET /api/notifications/{userId}

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Response (200 OK)**

```json
{
  "notifications": [
    {
      "notificationId": "n001",
      "type": "Placement",
      "title": "Placement Opportunity",
      "message": "CSX Corporation is hiring",
      "isRead": false,
      "createdAt": "2026-04-22T17:51:18Z"
    }
  ]
}
```
### 3. Mark Notification as Read

**Endpoint**

PUT /api/notifications/{notificationId}/read

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Response (200 OK)**

```json
{
  "notificationId": "n001",
  "status": "success",
  "message": "Notification marked as read"
}
```
### 4. Mark All Notifications as Read

**Endpoint**

PUT /api/notifications/{userId}/read-all

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Response (200 OK)**

```json
{
  "userId": "12345",
  "status": "success",
  "message": "All notifications marked as read"
}
```
### 5. Delete Notification

**Endpoint**

DELETE /api/notifications/{notificationId}

**Headers**

```json
{
  "Content-Type": "application/json"
}
```

**Response (200 OK)**

```json
{
  "notificationId": "n001",
  "status": "success",
  "message": "Notification deleted successfully"
}
```
### 6. Real-Time Notification Delivery

**Technology**

WebSocket

**Flow**

1. User logs in to the application.
2. A WebSocket connection is established with the server.
3. When a new notification is created, the server pushes it instantly to connected users.
4. The notification appears on the user's screen without refreshing the page.

**Benefits**

- Instant delivery
- Reduced server polling
- Better user experience
- Scalable for large number of users

### Logging Middleware Integration

The application will use a reusable logging middleware.

Example:

```javascript
Log("backend", "info", "service", "Notification created successfully");

Log("frontend", "info", "component", "Notification panel opened");
```

All application events, errors and important actions will be logged through the centralized logging service.

