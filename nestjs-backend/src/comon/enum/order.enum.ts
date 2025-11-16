// src/common/enums/order.enum.ts

// Tương ứng với: CREATE TYPE order_status_enum AS ENUM ('pending', 'confirmed', 'preparing', 'delivering', 'completed', 'cancelled');
export enum OrderStatusEnum {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  DELIVERING = 'delivering',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}
