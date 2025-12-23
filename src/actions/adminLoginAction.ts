import type { LoginResponse } from "../models/auth";

export async function adminLoginAction(
  _prevState: LoginResponse,
  formData: FormData,
  loginFn: (payload: {
    username: string;
    password: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }) => Promise<any>
): Promise<LoginResponse> {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { status: "error", message: "همه فیلدها الزامی هستند" };
  }

  const res = await loginFn({ username, password });

  if (!res || res.length === 0) {
    return { status: "error", message: "نام کاربری یا رمز عبور اشتباه است" };
  }

  localStorage.setItem("accessToken", "FAKE_ADMIN_TOKEN");

  return {
    status: "success",
    message: "ورود موفق",
    accessToken: "FAKE_ADMIN_TOKEN",
  };
}
