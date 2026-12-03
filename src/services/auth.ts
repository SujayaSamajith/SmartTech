import { isAxiosError } from "axios";
import api from "./api";

export type AuthUser = {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  role: "customer" | "admin";
  createdAt?: string;
  updatedAt?: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type RegistrationDetails = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

type UserResponse = { user: AuthUser };

export async function submitLogin(credentials: LoginCredentials): Promise<AuthUser> {
  const { data } = await api.post<UserResponse>("/auth/login", credentials);
  return data.user;
}

export async function submitRegistration(details: RegistrationDetails): Promise<AuthUser> {
  const { data } = await api.post<UserResponse>("/auth/register", {
    fullName: details.fullName,
    email: details.email,
    password: details.password,
    phoneNumber: details.phone.trim() || undefined,
  });
  return data.user;
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  const { data } = await api.get<UserResponse>("/auth/me");
  return data.user;
}

export async function submitLogout(): Promise<void> {
  await api.post("/auth/logout");
}

export function getAuthErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<{ message?: string; errors?: Array<{ message?: string }> }>(error)) {
    const firstFieldError = error.response?.data?.errors?.[0]?.message;
    if (firstFieldError) return firstFieldError;
    if (error.response?.data?.message) return error.response.data.message;
    if (error.response?.status === 409) return "An account with this email already exists.";
    if (!error.response) return "Could not reach SmartTech. Check that the backend is running and try again.";
  }
  return fallback;
}
