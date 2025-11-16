import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { MenuItemsModule } from './menu_items/menu_items.module';
import { MenusModule } from './menus/menus.module';
import { MenuItemOptionsModule } from './menu_item_options/menu_item_options.module';
import { ReviewsModule } from './reviews/reviews.module';
import { OrdersModule } from './orders/orders.module';
import { OrderDetailsModule } from './order_details/order_details.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { JwtAuthGuard } from './auth/passport/jwt-auth.guard';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { join } from 'path';
import { TransformInterceptor } from './core/transform.interceptor';
@Module({
  imports: [
    MailerModule.forRootAsync({
      // 1. Phải import ConfigModule
      imports: [ConfigModule],

      // 2. Dùng ( ) thay vì { } để tự động return object
      useFactory: async (configService: ConfigService) => ({
        // 3. Toàn bộ cấu hình phải nằm BÊN TRONG object này
        transport: {
          host: 'smtp.gmail.com', // MailDev host
          port: 465, // MailDev port
          // ignoreTLS: true,
          secure: true,
          auth: {
            // 4. Dùng ConfigService để lấy biến
            user: configService.get<string>('MAIL_INCOMING_USER'),
            pass: configService.get<string>('MAIL_INCOMING_PASS'),
          },
        },
        defaults: {
          from: '"No Reply" <no-reply@localhost>',
        },
        preview: false, // Tự động mở email trong trình duyệt (tuyệt vời cho dev)
        template: {
          dir: join(__dirname, 'mail/template'),
          adapter: new HandlebarsAdapter(),
          options: {
            strict: true,
          },
        },
      }), // 2 (part 2). Đóng ngoặc ( )

      // 5. Phải inject ConfigService vào
      inject: [ConfigService],
    }),
    ConfigModule.forRoot({
      isGlobal: true, // Biến môi trường có sẵn trong toàn bộ ứng dụng
    }),

    // 2. Cấu hình TypeORM với PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        // <-- Thay đổi cú pháp từ () => ({...}) sang () => { return {...} }

        // 🔥 LOGS KIỂM TRA ĐƯỢC THÊM VÀO ĐÂY 🔥
        console.log('--- DB CONFIG CHECK ---');
        console.log('DB HOST:', configService.get<string>('DATABASE_HOST'));
        console.log('DB USER:', configService.get<string>('DATABASE_USERNAME'));
        console.log('DB PASS:', configService.get<string>('DATABASE_PASSWORD')); // Kiểm tra giá trị mật khẩu
        console.log('-----------------------');

        return {
          type: 'postgres', // Chỉ định loại DB là PostgreSQL
          host: configService.get<string>('DATABASE_HOST'),
          port: configService.get<number>('DATABASE_PORT'),
          username: configService.get<string>('DATABASE_USERNAME'),
          password: configService.get<string>('DATABASE_PASSWORD'),
          database: configService.get<string>('DATABASE_NAME'),

          entities: [__dirname + '/**/*.entity{.ts,.js}'],

          // Tự động tạo schema DB dựa trên Entities của bạn (CHỈ NÊN DÙNG CHO PHÁT TRIỂN)
          synchronize: true,
        };
      }, // <-- Kết thúc hàm
      inject: [ConfigService],
    }),

    UsersModule,

    RestaurantsModule,

    MenuItemsModule,

    MenusModule,

    MenuItemOptionsModule,

    ReviewsModule,

    OrdersModule,

    OrderDetailsModule,

    AuthModule,

    // Thêm các Modules khác của bạn vào đây (ví dụ: ProductModule, UserModule...)
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
  ],
})
export class AppModule {}
