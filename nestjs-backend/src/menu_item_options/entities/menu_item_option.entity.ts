// src/menu_item_options/entities/menu_item_option.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { MenuItem } from '../../menu_items/entities/menu_item.entity';

@Entity({ name: 'menu_item_options' })
export class MenuItemOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  title: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'additional_price',
    default: 0,
    transformer: {
      // Tự động chuyển đổi string (từ DB) sang number (trong code)
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  additionalPrice: number;

  @Column({ type: 'text', nullable: true, name: 'optional_description' })
  optionalDescription: string;

  // --- Mối quan hệ với MenuItem ---
  // Nhiều Option thuộc về Một Món ăn (MenuItem)
  @ManyToOne(() => MenuItem, (menuItem) => menuItem.options, {
    onDelete: 'CASCADE', // Khớp với SQL: ON DELETE CASCADE
    nullable: false,
  })
  @JoinColumn({ name: 'menu_item_id' }) // Chỉ định tên cột FK trong DB
  menuItem: MenuItem;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;
}
