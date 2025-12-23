export interface AdminModel {
  id: number;
  username: string;
  password: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  status: "success" | "error";
  message?: string;
  accessToken?: string;
}