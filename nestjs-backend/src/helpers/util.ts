import * as bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

/**
 * Băm mật khẩu (Dùng khi ĐĂNG KÝ)
 * @param plainPassword Mật khẩu thuần
 * @returns Mật khẩu đã băm
 */
export const hashPasswordHelper = async (plainPassword: string) => {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
};

/**
 * So sánh mật khẩu (Dùng khi ĐĂNG NHẬP)
 * @param plainPassword Mật khẩu người dùng nhập
 * @param hashedPassword Mật khẩu đã băm lấy từ DB
 * @returns boolean
 */
export const comparePasswordHelper = async (
  plainPassword: string,
  hashedPassword: string, // <-- Lỗi 1: Phải thêm tham số này
) => {
  try {
    return bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    console.log(error);
  }
};
