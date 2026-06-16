export interface LoginRequest {
  account: string;
  password: string;
}

export interface LoginResponse {
  email: string;
  token: string;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password_confirmation: string;
}
