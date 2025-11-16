import { Module, forwardRef } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config'; // <-- Quan trọng
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './passport/LocalStrategy';
import { LocalAuthGuard } from './passport/LocalAuthGuard';
import { JwtStrategy } from './passport/jwt.strategy';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { JwtAuthGuard } from './passport/jwt-auth.guard';
import { TransformInterceptor } from '@/core/transform.interceptor';
@Module({
  imports: [
    UsersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],

      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET')!,

        signOptions: {
          // 1. ĐỔI 'get<string>' THÀNH 'get<number>'
          expiresIn: configService.get<number>('JWT_ACCESS_TOKKEN_EXPIRED')!,
        },
      }),

      inject: [ConfigService],
    }),
    PassportModule,
  ],
  // 5. Đảm bảo có Controllers và Providers
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
  ],
  exports: [AuthService],
})
export class AuthModule {}
