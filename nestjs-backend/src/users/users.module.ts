import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- 1. Import
import { User } from './entities/user.entity'; // <-- 2. Import Entity
import { MailerModule } from '@nestjs-modules/mailer'; // <-- 1. THÊM DÒNG NÀY
@Module({
  imports: [TypeOrmModule.forFeature([User]), MailerModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
