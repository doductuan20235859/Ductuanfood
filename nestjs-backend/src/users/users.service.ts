import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { v4 as uuidv4 } from 'uuid';
import { MailerService } from '@nestjs-modules/mailer';
import { BadRequestException, NotFoundException } from '@nestjs/common';

import * as bcrypt from 'bcrypt'; // <-- 1. Import bcrypt
import dayjs from 'dayjs';
import {
  ChangePasswordAuthDto,
  CodeAuthDto,
  CreateAuthDto,
} from '@/auth/dto/create-auth.dto';
import { hashPasswordHelper } from '@/helpers/util';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    // 2. THÊM DÒNG NÀY VÀO CONSTRUCTOR
    private readonly mailerService: MailerService,
  ) {
    console.log('--- 1. UsersService ĐÃ KHỞI TẠO ---');
  }
  async isEmailExist(email: string): Promise<boolean> {
    // Dùng findOne và 'where'
    const user = await this.userRepository.findOne({ where: { email } });
    return !!user; // Chuyển đổi (user / null) thành (true / false)
  }

  async create(createUserDto: CreateUserDto) {
    const { email } = createUserDto;

    const isExist = await this.isEmailExist(email);
    if (isExist === true) {
      throw new BadRequestException(
        `Email đã tồn tại: ${email}. Vui lòng sử dụng email khác.`,
      );
    }

    // Tự động băm: @BeforeInsert trong User Entity sẽ chạy
    const newUser = this.userRepository.create(createUserDto);
    const savedUser = await this.userRepository.save(newUser);

    return {
      id: savedUser.id, // <-- Trả về 'id' (number)
    };
  }

  async findAll(current: number, pageSize: number, query: string) {
    // (Bỏ qua 'aqp' - nó dành cho Mongoose. Tự làm pagination)
    if (!current || current < 1) current = 1;
    if (!pageSize || pageSize < 1) pageSize = 10;
    const skip = (current - 1) * pageSize;

    // Dùng findAndCount để lấy data và total
    const [results, totalItems] = await this.userRepository.findAndCount({
      // where: { ... }, // (Tương đương 'filter' của Mongoose)
      // order: { ... }, // (Tương đương 'sort' của Mongoose)
      take: pageSize,
      skip: skip,
      // Chọn các cột (select) để không lộ password
      select: [
        'id',
        'name',
        'email',
        'phone',
        'address',
        'imageUrl',
        'accountType',
        'role',
        'isActive',
        'createdAt',
        'updatedAt',
      ],
    });

    const totalPages = Math.ceil(totalItems / pageSize);

    return {
      meta: {
        current: current,
        pageSize: pageSize,
        pages: totalPages,
        total: totalItems,
      },
      results,
    };
  }

  async findOne(id: number) {
    // <-- ID là number
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }
    // delete user.password; // Xóa pass trước khi trả về
    return user;
  }
  async findByEmail(email: string) {
    // 4. Dùng 'this.userRepository' và cú pháp 'where'
    return await this.userRepository.findOne({ where: { email } });
  }
  async update(id: number, updateUserDto: UpdateUserDto) {
    // <-- Dùng 'id: number'
    return await this.userRepository.update(id, updateUserDto);
  }
  async remove(id: number) {
    // <-- Dùng 'id: number'
    const result = await this.userRepository.delete(id);
    if (result.affected === 0) {
      throw new BadRequestException('Id không hợp lệ hoặc user không tồn tại');
    }
    return result;
  }
  async handleRegister(registerDto: CreateAuthDto) {
    const { name, email, password } = registerDto;

    const isExist = await this.isEmailExist(email);
    if (isExist === true) {
      throw new BadRequestException(
        `Email đã tồn tại: ${email}. Vui lòng sử dụng email khác.`,
      );
    }

    const codeId = uuidv4();

    // @BeforeInsert sẽ tự động băm 'password'
    const newUser = this.userRepository.create({
      name,
      email,
      password,
      isActive: false, // (Entity của bạn đã có default: false, nên dòng này không bắt buộc)
      verificationCode: codeId,
      codeExpiredAt: dayjs().add(120, 'minutes').toDate(), // Phải dùng .toDate()
    });

    const savedUser = await this.userRepository.save(newUser);

    this.mailerService.sendMail({
      to: savedUser.email,
      subject: 'Activate your account at DucTuan ',
      template: 'register',
      context: {
        name: savedUser?.name ?? savedUser.email,
        activationCode: codeId,
      },
    });

    return { id: savedUser.id }; // Sửa lỗi 'F._id' -> 'savedUser.id'
  }
  async handleActive(data: CodeAuthDto) {
    const user = await this.userRepository.findOne({
      where: {
        id: data.id,
        verificationCode: data.code,
      },
    });

    if (!user) {
      throw new BadRequestException('Mã code không hợp lệ hoặc đã hết hạn');
    }

    //Dùng 'codeExpiredAt' (camelCase) từ Entity
    const isBeforeCheck = dayjs().isBefore(user.codeExpiredAt);

    if (isBeforeCheck) {
      // Dùng 'update' của repository
      await this.userRepository.update(user.id, {
        isActive: true,
        verificationCode: null, // Vô hiệu hóa code
        codeExpiredAt: null,
      });
      return { isBeforeCheck };
    } else {
      throw new BadRequestException('Mã code không hợp lệ hoặc đã hết hạn');
    }
  }
  async retryActive(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user) {
      throw new BadRequestException('Tài khoản không tồn tại');
    }
    if (user.isActive) {
      throw new BadRequestException('Tài khoản đã được kích hoạt');
    }

    const codeId = uuidv4();

    // Cập nhật thuộc tính của entity
    user.verificationCode = codeId;
    user.codeExpiredAt = dayjs().add(120, 'minutes').toDate();

    // Dùng .save() để lưu entity đã cập nhật
    await this.userRepository.save(user);

    this.mailerService.sendMail({
      to: user.email,
      subject: 'Activate your account at DucTuan Food',
      template: 'register',
      context: {
        name: user?.name ?? user.email,
        activationCode: codeId,
      },
    });
    return { id: user.id };
  }

  // Dịch hàm retryPassword
  async retryPassword(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user) {
      throw new BadRequestException('Tài khoản không tồn tại');
    }

    const codeId = uuidv4();
    user.verificationCode = codeId;
    user.codeExpiredAt = dayjs().add(120, 'minutes').toDate();
    await this.userRepository.save(user);

    this.mailerService.sendMail({
      to: user.email,
      subject: 'Change your password account at DucTuanFood',
      template: 'register', // (Bạn nên dùng template khác)
      context: {
        name: user?.name ?? user.email,
        activationCode: codeId,
      },
    });
    return { id: user.id, email: user.email };
  }

  // Dịch hàm changePassword
  async changePassword(data: ChangePasswordAuthDto) {
    if (data.confirmPassword !== data.password) {
      throw new BadRequestException(
        'Mật khẩu/xác nhận mật khẩu không chính xác.',
      );
    }

    const user = await this.userRepository.findOne({
      where: { email: data.email },
    });

    if (!user) {
      throw new BadRequestException('Tài khoản không tồn tại');
    }

    const isBeforeCheck = dayjs().isBefore(user.codeExpiredAt);

    if (isBeforeCheck) {
      // PHẢI băm thủ công ở đây
      // vì @BeforeInsert không chạy, và @BeforeUpdate có thể bạn chưa viết
      user.password = await hashPasswordHelper(data.password);
      user.verificationCode = null; // Vô hiệu hóa code
      user.codeExpiredAt = null; // Vô hiệu hóa code

      await this.userRepository.save(user);

      return { isBeforeCheck };
    } else {
      throw new BadRequestException('Mã code không hợp lệ hoặc đã hết hạn');
    }
  }
}
