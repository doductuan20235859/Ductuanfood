import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Menu } from '../../menus/entities/menu.entity'; // <-- 2. Import Menu
import { Review } from '../../reviews/entities/review.entity'; // <-- 2. Import Review
import { Order } from '../../orders/entities/order.entity'; // <-- 1. Import Order
@Entity({ name: 'restaurants' }) // Ánh xạ với table 'restaurants'
export class Restaurant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: false })
  address: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({
    type: 'decimal',
    precision: 2, // Tổng số chữ số
    scale: 1, // Số chữ số sau dấu phẩy
    default: 0.0,
  })
  rating: number;
  // --- 3. Thêm mối quan hệ tại đây ---
  // Một Nhà hàng có Nhiều Menu
  @OneToMany(() => Menu, (menu) => menu.restaurant)
  menus: Menu[]; // Đây là một mảng các Menu
  // --- Hết phần thêm ---
  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
  @OneToMany(() => Review, (review) => review.restaurant)
  reviews: Review[];
  @OneToMany(() => Order, (order) => order.restaurant)
  orders: Order[];
}
