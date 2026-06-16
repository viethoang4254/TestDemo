export interface AuthUser {
  id: number;
  username: string;
  fullName?: string;
  email: string;
  roles: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  fullName: string;
  email: string;
  password: string;
}

export interface JwtResponse extends AuthUser {
  token: string;
  type: string;
}
