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

# Stage 2

## Database Choice

I recommend PostgreSQL as the primary database for the notification system. Notifications contain structured relationships between users and notifications, making a relational database a suitable choice. PostgreSQL provides ACID compliance, strong indexing support, reliability, and scalability.

### Why PostgreSQL?

* Structured relational data model
* Strong query performance
* Efficient indexing capabilities
* Transaction support
* Easy horizontal scaling through replicas
* Mature and widely adopted technology

## Database Schema

### Users Table

| Column     | Type         | Constraints      |
| ---------- | ------------ | ---------------- |
| user_id    | UUID         | Primary Key      |
| name       | VARCHAR(100) | NOT NULL         |
| email      | VARCHAR(255) | UNIQUE, NOT NULL |
| created_at | TIMESTAMP    | NOT NULL         |

### Notifications Table

| Column            | Type         | Constraints   |
| ----------------- | ------------ | ------------- |
| notification_id   | UUID         | Primary Key   |
| user_id           | UUID         | Foreign Key   |
| title             | VARCHAR(255) | NOT NULL      |
| message           | TEXT         | NOT NULL      |
| notification_type | VARCHAR(50)  | NOT NULL      |
| is_read           | BOOLEAN      | DEFAULT FALSE |
| created_at        | TIMESTAMP    | NOT NULL      |

## Sample SQL Queries

### Create Notification

```sql
INSERT INTO notifications (
notification_id,
user_id,
title,
message,
notification_type,
is_read,
created_at
)
VALUES (
gen_random_uuid(),
'123e4567-e89b-12d3-a456-426614174000',
'Placement Opportunity',
'CSX Corporation is hiring',
'Placement',
FALSE,
NOW()
);
```

### Get User Notifications

```sql
SELECT *
FROM notifications
WHERE user_id = '123e4567-e89b-12d3-a456-426614174000'
ORDER BY created_at DESC;
```

### Mark Notification As Read

```sql
UPDATE notifications
SET is_read = TRUE
WHERE notification_id = 'notification-id';
```

### Mark All Notifications As Read

```sql
UPDATE notifications
SET is_read = TRUE
WHERE user_id = '123e4567-e89b-12d3-a456-426614174000';
```

### Delete Notification

```sql
DELETE FROM notifications
WHERE notification_id = 'notification-id';
```

## Challenges at Scale

As notification volume increases, the following problems may occur:

1. Slow query execution
2. Increased storage requirements
3. Higher database load
4. Longer response times
5. Full table scans

## Scaling Strategy

### Indexing

```sql
CREATE INDEX idx_notifications_user_read_created
ON notifications(user_id, is_read, created_at DESC);
```

### Read Replicas

Use read replicas to handle notification fetch requests separately from write operations.

### Partitioning

Partition notifications by creation date to reduce scan size and improve query performance.

### Caching

Store frequently accessed notifications and unread counts in Redis.

### Archival Strategy

Move old notifications to archive storage after a retention period to keep the active table small and performant.


# Stage 3

## Analysis of Existing Query

Given Query:

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt ASC;
```

### Is the Query Accurate?

Yes. The query correctly retrieves unread notifications for a specific student and sorts them by creation time.

### Why is the Query Slow?

With 5,000,000 notifications, the database may perform a large scan if proper indexes are not available.

Potential reasons:

- Missing indexes on studentID and isRead
- Sorting operation on createdAt
- Large table size
- High concurrent access

### Recommended Index

```sql
CREATE INDEX idx_notifications_student_read_created
ON notifications(studentID, isRead, createdAt);
```

This composite index helps the database quickly locate unread notifications for a student and return them in sorted order.

### Computational Cost

Without Index:
- Time Complexity: O(N)

With Composite Index:
- Time Complexity: O(log N)

## Should We Add Indexes on Every Column?

No.

Adding indexes on every column is not a good practice because:

- Increased storage consumption
- Slower INSERT operations
- Slower UPDATE operations
- Additional maintenance overhead

Indexes should only be created on frequently filtered, joined, or sorted columns.

## Query to Find Students Who Received Placement Notifications in Last 7 Days

```sql
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL '7 DAYS';
```

## Additional Optimization Strategies

- Pagination for notification retrieval
- Redis caching for unread counts
- Table partitioning by date
- Read replicas for heavy read traffic
- Archiving old notifications

# Stage 4

## Handling Database Overload

If the notification system receives millions of requests per day, the database can become a bottleneck. A scalable architecture is required to maintain performance and availability.

### Problems

* High database load
* Slow response times
* Increased latency
* Resource exhaustion
* Reduced user experience

### Solution 1: Redis Caching

Store frequently accessed data such as unread notification counts and recent notifications in Redis.

Benefits:

* Faster response times
* Reduced database queries
* Lower server load

### Solution 2: Pagination

Instead of loading all notifications at once, return notifications in pages.

Example:

```http
GET /api/notifications?page=1&limit=20
```

Benefits:

* Reduced memory usage
* Faster API responses
* Better scalability

### Solution 3: Read Replicas

Use read replicas to handle notification retrieval requests.

Benefits:

* Separates read and write workloads
* Improves scalability
* Reduces load on primary database

### Solution 4: Database Partitioning

Partition notifications by creation date.

Example:

* Notifications_2025
* Notifications_2026

Benefits:

* Faster queries
* Smaller index sizes
* Improved maintenance

### Solution 5: Background Processing

Move heavy tasks to background workers.

Examples:

* Bulk notification delivery
* Email notifications
* Push notification generation

Benefits:

* Better responsiveness
* Improved reliability
* Efficient resource usage

## Recommended Architecture

Client Application

↓

API Server

↓

Redis Cache

↓

PostgreSQL Database

↓

Background Workers

# Stage 5

## Improving Bulk Notification Delivery

The current implementation sends notifications sequentially to all users. This approach becomes inefficient when the user base grows significantly.

### Problems with the Current Approach

* High execution time
* Poor scalability
* Increased database load
* Single point of failure
* Delayed notification delivery

### Proposed Solution

Use an asynchronous event-driven architecture with a message queue.

### Architecture

Notification Service

↓

Message Queue (RabbitMQ / Kafka)

↓

Worker Services

↓

Users

### Workflow

1. Notification request is received.
2. Notification is pushed to the message queue.
3. Worker services consume messages from the queue.
4. Notifications are delivered independently.
5. Failed deliveries are retried automatically.

### Advantages

* Improved scalability
* Faster response times
* Better fault tolerance
* Retry support
* Independent processing

## Additional Enhancements

### Batch Processing

Instead of sending notifications one by one, process them in batches.

Benefits:

* Reduced network overhead
* Faster execution
* Better resource utilization

### Retry Mechanism

Implement automatic retries for temporary failures.

Benefits:

* Improved reliability
* Reduced notification loss

### Monitoring

Track notification delivery metrics such as:

* Success rate
* Failure rate
* Processing time
* Queue length

### Final Recommendation

A queue-based architecture combined with background workers, caching, and database optimization provides the most scalable solution for handling large-scale notification delivery systems.

# Stage 6

## Priority Notification Ranking

Notifications are ranked using two factors:

1. Notification Type Priority
   - Placement = 3
   - Result = 2
   - Event = 1

2. Recency
   - More recent notifications receive higher priority within the same category.

### Approach

The notifications are sorted based on type priority and timestamp. After sorting, the top 10 notifications are returned to the user.

### Time Complexity

- Sorting: O(n log n)
- Retrieving Top 10: O(10)

### Implementation

A JavaScript implementation was created in:

```text
notification_app_be/priority_notifications.js
```

The implementation successfully ranks notifications and returns the highest-priority notifications.