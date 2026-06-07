export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: string;
}

export interface CreateUserDTO {
  email: string;
  password: string;
  name: string;
}
