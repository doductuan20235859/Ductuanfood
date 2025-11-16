import { IsString, IsOptional, IsPhoneNumber, IsUrl } from 'class-validator';

export class UpdateUserDto {
  @IsOptional() // 1. Cho phép bỏ trống
  @IsString({ message: 'Tên phải là một chuỗi' })
  name?: string; // 2. Dấu ?_báo_trường_này_là_optional

  @IsOptional()
  @IsPhoneNumber('VN', { message: 'Số điện thoại không đúng định dạng' })
  phone?: string;

  @IsOptional()
  @IsString({ message: 'Địa chỉ phải là một chuỗi' })
  address?: string;

  @IsOptional()
  @IsUrl({}, { message: 'URL hình ảnh không hợp lệ' })
  imageUrl?: string;
}
