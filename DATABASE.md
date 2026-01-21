# Database Schema Documentation

## Collections Overview

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    MENU_ITEM ||--o{ ORDER_ITEM : references
    
    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        String role
        String phone
        String address
        Date createdAt
        Date updatedAt
    }
    
    MENU_ITEM {
        ObjectId _id PK
        String name
        String description
        Number price
        String category
        String imageUrl
        Boolean isAvailable
        Date createdAt
        Date updatedAt
    }
    
    ORDER {
        ObjectId _id PK
        ObjectId user_id FK
        Array orderItems
        Object deliveryAddress
        String paymentMethod
        Number itemsPrice
        Number taxPrice
        Number shippingPrice
        Number totalPrice
        Boolean isPaid
        Date paidAt
        Boolean isDelivered
        Date deliveredAt
        String status
        Date createdAt
        Date updatedAt
    }
    
    ORDER_ITEM {
        ObjectId product FK
        String name
        Number qty
        String image
        Number price
    }
```

## User Collection

**Purpose**: Store user accounts with role-based access

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| _id | ObjectId | Yes | Auto | Primary key |
| name | String | Yes | - | User's full name |
| email | String | Yes | - | Unique email (login) |
| password | String | Yes | - | Hashed password |
| role | String | Yes | 'customer' | customer/admin/delivery |
| phone | String | No | - | Contact number |
| address | String | No | - | Delivery address |
| createdAt | Date | Auto | Now | Account creation |
| updatedAt | Date | Auto | Now | Last update |

**Indexes**: 
- email (unique)

**Hooks**:
- Pre-save: Hash password with bcrypt

## MenuItem Collection

**Purpose**: Store food items available for order

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| _id | ObjectId | Yes | Auto | Primary key |
| name | String | Yes | - | Item name |
| description | String | Yes | - | Item description |
| price | Number | Yes | - | Price in USD |
| category | String | Yes | - | Category (e.g., Burgers) |
| imageUrl | String | Yes | - | Image URL |
| isAvailable | Boolean | No | true | Stock availability |
| createdAt | Date | Auto | Now | Item creation |
| updatedAt | Date | Auto | Now | Last update |

## Order Collection

**Purpose**: Store customer orders with status tracking

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| _id | ObjectId | Yes | Auto | Primary key |
| user | ObjectId | Yes | - | Reference to User |
| orderItems | Array | Yes | - | Array of order items |
| deliveryAddress | Object | Yes | - | Delivery location |
| paymentMethod | String | Yes | - | Payment type |
| itemsPrice | Number | Yes | 0 | Subtotal |
| taxPrice | Number | Yes | 0 | Tax amount |
| shippingPrice | Number | Yes | 0 | Delivery fee |
| totalPrice | Number | Yes | 0 | Grand total |
| isPaid | Boolean | No | false | Payment status |
| paidAt | Date | No | - | Payment timestamp |
| isDelivered | Boolean | No | false | Delivery status |
| deliveredAt | Date | No | - | Delivery timestamp |
| status | String | No | 'Pending' | Order workflow status |
| createdAt | Date | Auto | Now | Order creation |
| updatedAt | Date | Auto | Now | Last update |

**Order Item Schema** (Embedded):
```javascript
{
  product: ObjectId,  // Reference to MenuItem
  name: String,
  qty: Number,
  image: String,
  price: Number
}
```

**Delivery Address Schema** (Embedded):
```javascript
{
  address: String,
  city: String,
  postalCode: String,
  country: String
}
```

## Status Flow

```mermaid
stateDiagram-v2
    [*] --> Pending: Order Created
    Pending --> Preparing: Admin Action
    Preparing --> OutForDelivery: Admin Action
    OutForDelivery --> Delivered: Admin/Delivery Action
    Delivered --> [*]
```

## Sample Data

### User
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "customer@example.com",
  "password": "$2a$10$...",
  "role": "customer",
  "phone": "+1234567890",
  "address": "123 Main St",
  "createdAt": "2024-01-12T08:00:00.000Z",
  "updatedAt": "2024-01-12T08:00:00.000Z"
}
```

### MenuItem
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Classic Burger",
  "description": "Juicy beef patty with cheese",
  "price": 8.99,
  "category": "Burgers",
  "imageUrl": "https://example.com/burger.jpg",
  "isAvailable": true,
  "createdAt": "2024-01-12T08:00:00.000Z",
  "updatedAt": "2024-01-12T08:00:00.000Z"
}
```

### Order
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "user": "507f1f77bcf86cd799439011",
  "orderItems": [
    {
      "product": "507f1f77bcf86cd799439012",
      "name": "Classic Burger",
      "qty": 2,
      "image": "https://example.com/burger.jpg",
      "price": 8.99
    }
  ],
  "deliveryAddress": {
    "address": "123 Main St",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Cash",
  "itemsPrice": 17.98,
  "taxPrice": 1.80,
  "shippingPrice": 5.00,
  "totalPrice": 24.78,
  "isPaid": false,
  "isDelivered": false,
  "status": "Pending",
  "createdAt": "2024-01-12T09:00:00.000Z",
  "updatedAt": "2024-01-12T09:00:00.000Z"
}
```
