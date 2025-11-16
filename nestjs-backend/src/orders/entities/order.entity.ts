// src/orders/entities/order.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany, // Sẽ dùng cho OrderDetail
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { OrderStatusEnum } from '../../comon/enum/order.enum';
import { OrderDetail } from '../../order_details/entities/order_detail.entity'; // <-- 1. Import OrderDetail
@Entity({ name: 'orders' })
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'total_price',
    nullable: false,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  totalPrice: number;

  @Column({
    type: 'enum',
    enum: OrderStatusEnum,
    default: OrderStatusEnum.PENDING,
  })
  status: OrderStatusEnum;

  @Column({ type: 'text', nullable: true, name: 'delivery_address' })
  deliveryAddress: string;

  // Dùng @CreateDateColumn thay cho @Column + DEFAULT NOW()
  @CreateDateColumn({ type: 'timestamptz', name: 'order_at' })
  orderAt: Date;

  @Column({ type: 'timestamptz', nullable: true, name: 'delivery_at' })
  deliveryAt: Date;

  // --- Mối quan hệ với User ---
  @ManyToOne(() => User, (user) => user.orders, {
    onDelete: 'SET NULL', // Khớp SQL
    nullable: true, // Cho phép cột này là NULL (để SET NULL hoạt động)
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  // --- Mối quan hệ với Restaurant ---
  @ManyToOne(() => Restaurant, (restaurant) => restaurant.orders, {
    onDelete: 'SET NULL', // Khớp SQL
    nullable: true, // Cho phép cột này là NULL (để SET NULL hoạt động)
  })
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @OneToMany(() => OrderDetail, (detail) => detail.order)
  orderDetails: OrderDetail[];
}
