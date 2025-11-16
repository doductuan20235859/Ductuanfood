// src/reviews/entities/review.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { User } from '../../users/entities/user.entity';

@Entity({ name: 'reviews' })
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  // Kiểu `smallint` (SQL) map với `number` (TS)
  @Column({ type: 'smallint', nullable: false })
  rating: number; // Ràng buộc CHECK (1-5) nằm ở DB, bạn nên thêm Validation ở DTO

  @Column({ type: 'text', nullable: true })
  comment: string;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'image_url' })
  imageUrl: string;

  // --- Mối quan hệ với Restaurant ---
  @ManyToOne(() => Restaurant, (restaurant) => restaurant.reviews, {
    onDelete: 'CASCADE', // Khớp SQL
    nullable: false,
  })
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  // --- Mối quan hệ với User ---
  @ManyToOne(() => User, (user) => user.reviews, {
    onDelete: 'CASCADE', // Khớp SQL
    nullable: false,
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;
}
