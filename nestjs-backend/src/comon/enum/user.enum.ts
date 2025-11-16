// src/common/enums/user.enum.ts

// Tương ứng với: CREATE TYPE user_role_enum AS ENUM ('customer', 'admin', 'owner');
export enum UserRoleEnum {
  CUSTOMER = 'customer',
  ADMIN = 'admin',
  OWNER = 'owner',
}

// Tương ứng với: CREATE TYPE account_type_enum AS ENUM ('local', 'google', 'facebook');
export enum AccountTypeEnum {
  LOCAL = 'local',
  GOOGLE = 'google',
  FACEBOOK = 'facebook',
}
