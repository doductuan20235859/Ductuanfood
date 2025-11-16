import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  BeforeInsert, // <-- 1. Import hook
} from 'typeorm';
import { AccountTypeEnum, UserRoleEnum } from '../../comon/enum/user.enum';
import { Review } from '../../reviews/entities/review.entity'; // <-- 2. Import Review
import { Order } from '../../orders/entities/order.entity'; // <-- 1. Import Order
import * as bcrypt from 'bcrypt';

@Entity({ name: 'users' }) // Ánh xạ với table 'users' trong DB
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  password: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string;

  @Column({ type: 'text', nullable: true })
  address: string;

  // Dùng 'name' để map 'camelCase' (code) với 'snake_case' (DB)
  @Column({ type: 'varchar', length: 255, nullable: true, name: 'image_url' })
  imageUrl: string;

  @Column({
    type: 'enum',
    enum: AccountTypeEnum,
    name: 'account_type',
    default: AccountTypeEnum.LOCAL,
  })
  accountType: AccountTypeEnum;

  @Column({
    type: 'enum',
    enum: UserRoleEnum,
    default: UserRoleEnum.CUSTOMER,
  })
  role: UserRoleEnum;

  @Column({ type: 'boolean', default: false, name: 'is_active' })
  isActive: boolean;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    name: 'verification_code',
  })
  verificationCode: string | null; // <-- ĐÃ SỬA
  @Column({ type: 'timestamptz', nullable: true, name: 'code_expired_at' })
  codeExpiredAt: Date | null; // <-- ĐÃ SỬA
  // TypeORM tự động quản lý cột này
  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  // TypeORM tự động quản lý cột này
  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];
  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];
  @BeforeInsert()
  async hashPassword() {
    // Chỉ băm nếu mật khẩu có thay đổi (hoặc là mật khẩu mới)
    if (this.password) {
      const salt = await bcrypt.genSalt(10); // 10 là số vòng lặp (salt rounds)
      this.password = await bcrypt.hash(this.password, salt);
    }
  }
}
