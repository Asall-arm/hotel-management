import { useActionState } from "react";
import { useNavigate } from "react-router-dom";
import { useLazyLoginAdminQuery } from "../../../services/auth/auth";
import { adminLoginAction } from "../../../actions/adminLoginAction";
import type { LoginResponse } from "../../../models/auth";

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [loginAdmin,{isLoading }] = useLazyLoginAdminQuery();

  const [state, formAction, isPending] = useActionState<LoginResponse>(
  async (_prevState: LoginResponse, formData: FormData) => {     
    const result = await adminLoginAction(
      _prevState,
      formData,
      loginAdmin
    );

      if (result.status === "success") {
        navigate("/admin");
      }

      if (isLoading) return <p>در حال بارگذاری...</p>;

      return result;
    },
    { status: "idle" }
  );

  return (
    <form
      action={formAction}
      className="max-w-md mx-auto mt-20 space-y-4 border p-6 rounded-lg"
    >
      <h2 className="text-xl font-bold">ورود ادمین</h2>

      <input
        name="username"
        placeholder="نام کاربری"
        className="border p-2 w-full rounded"
      />

      <input
        name="password"
        type="password"
        placeholder="رمز عبور"
        className="border p-2 w-full rounded"
      />

      <button
        type="submit"
        disabled={isPending}
        className="bg-red-600 text-white p-2 rounded w-full"
      >
        {isPending ? "در حال ورود..." : "ورود"}
      </button>

      {state.status === "error" && (
        <p className="text-red-600 text-sm">{state.message}</p>
      )}
    </form>
  );
};
