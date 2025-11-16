// src/menus/entities/menu.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { MenuItem } from '../../menu_items/entities/menu_item.entity'; // import { MenuItem } from '../../menu-items/entities/menu-item.entity';

@Entity({ name: 'menus' })
export class Menu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'image_url' })
  imageUrl: string;

  // --- Mối quan hệ với Restaurant ---
  // Nhiều Menu thuộc về Một Nhà hàng
  @ManyToOne(() => Restaurant, (restaurant) => restaurant.menus, {
    onDelete: 'CASCADE', // Khớp với SQL: ON DELETE CASCADE
    nullable: false, // Khớp với SQL: NOT NULL
  })
  @JoinColumn({ name: 'restaurant_id' }) // Chỉ định tên cột FK trong DB
  restaurant: Restaurant;

  /*
  // --- Mối quan hệ với MenuItem (sẽ thêm ở bước sau) ---
  // Một Menu có Nhiều Món ăn (MenuItem)
  @OneToMany(() => MenuItem, (menuItem) => menuItem.menu)
  menuItems: MenuItem[];
  */
  @OneToMany(() => MenuItem, (menuItem) => menuItem.menu)
  menuItems: MenuItem[]; // Đây là một mảng các Món ăn
  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
}
