// src/menu-items/entities/menu-item.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany, // Sẽ dùng cho bảng Options
} from 'typeorm';
import { Menu } from '../../menus/entities/menu.entity';
import { MenuItemOption } from '../../menu_item_options/entities/menu_item_option.entity';
import { OrderDetail } from '../../order_details/entities/order_detail.entity';
@Entity({ name: 'menu_items' })
export class MenuItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'decimal',
    precision: 10, // Tổng 10 chữ số
    scale: 2, // 2 chữ số sau dấu phẩy
    name: 'base_price',
    nullable: false,
    transformer: {
      // Giúp chuyển đổi qua lại giữa string (từ DB) và number (trong JS)
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  basePrice: number;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'image_url' })
  imageUrl: string;

  // --- Mối quan hệ với Menu ---
  // Nhiều Món ăn (MenuItem) thuộc về Một Menu
  @ManyToOne(() => Menu, (menu) => menu.menuItems, {
    onDelete: 'CASCADE', // Khớp với SQL: ON DELETE CASCADE
    nullable: false,
  })
  @JoinColumn({ name: 'menu_id' }) // Chỉ định tên cột FK trong DB
  menu: Menu;
  @OneToMany(() => MenuItemOption, (option) => option.menuItem)
  options: MenuItemOption[]; // Một mảng các tùy chọn
  @OneToMany(() => OrderDetail, (detail) => detail.menuItem)
  orderDetails: OrderDetail[];
  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
}
