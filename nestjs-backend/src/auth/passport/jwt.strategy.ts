import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly usersService: UsersService, // Chúng ta cần UsersService để tìm user
  ) {
    super({
      // 1. Chỉ định cách lấy token: Từ Authorization Header
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // 2. Không bỏ qua token hết hạn
      ignoreExpiration: false,
      // 3. Lấy secret key từ ConfigService (giống hệt file auth.module.ts)
      secretOrKey: configService.get<string>('JWT_SECRET')!,
    });

    console.log('--- 5. JwtStrategy ĐÃ KHỞI TẠO ---'); // Thêm log khởi tạo
  }

  /**
   * Hàm này được AuthGuard('jwt') tự động gọi
   * sau khi nó xác thực token thành công
   * @param payload Payload đã được giải mã từ token (vd: { email, sub, role })
   */
  async validate(payload: any) {
    console.log('--- 6. HÀM VALIDATE (JWT) ĐANG CHẠY ---');

    // 4. Tìm user trong DB dựa trên 'sub' (ID) từ payload
    const user = await this.usersService.findOne(payload.sub); // Dùng hàm findOne(id)

    if (!user) {
      throw new UnauthorizedException('Token không hợp lệ');
    }

    return { userId: payload.sub, username: payload.username };
  }
}
