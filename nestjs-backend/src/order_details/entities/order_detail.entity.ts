// src/order_details/entities/order_detail.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from '../../orders/entities/order.entity';
import { MenuItem } from '../../menu_items/entities/menu_item.entity';
import { SelectedOption } from '../interfaces/selected-option.interface';

@Entity({ name: 'order_details' })
export class OrderDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  quantity: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'unit_price',
    nullable: false,
    transformer: {
      // Tự động chuyển đổi string (từ DB) sang number (trong code)
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  unitPrice: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  // Sử dụng kiểu 'jsonb' cho PostgreSQL
  @Column({
    type: 'jsonb',
    nullable: true,
    name: 'selected_options',
  })
  selectedOptions: SelectedOption[]; // Gõ (type) ở đây là một mảng interface ta vừa tạo

  // --- Mối quan hệ với Order ---
  @ManyToOne(() => Order, (order) => order.orderDetails, {
    onDelete: 'CASCADE', // Khớp SQL
    nullable: false,
  })
  @JoinColumn({ name: 'order_id' })
  order: Order;

  // --- Mối quan hệ với MenuItem ---
  @ManyToOne(() => MenuItem, (menuItem) => menuItem.orderDetails, {
    onDelete: 'SET NULL', // Khớp SQL
    nullable: true, // Cho phép cột này là NULL
  })
  @JoinColumn({ name: 'menu_item_id' })
  menuItem: MenuItem;
}
