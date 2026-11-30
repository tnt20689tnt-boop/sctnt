import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, UserRound, ShieldCheck, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDemo } from "@/components/demo-provider";
import { DemoNotice } from "@/components/public-sections";
import type { DemoRole } from "@/lib/demo";
export function DemoAuth({ register = false }: { register?: boolean }) {
  const [role, setRole] = useState<DemoRole>("customer");
  const { setRole: enter } = useDemo();
  const navigate = useNavigate();
  const submit = () => {
    enter(role);
    void navigate({ to: role === "admin" ? "/admin" : "/dashboard" });
  };
  return (
    <main className="auth-wrap">
      <div className="auth-panel">
        <span className="overline">
          <FlaskConical size={16} /> SafeCloudTNT · Demo
        </span>
        <h1>{register ? "Bắt đầu trải nghiệm" : "Chào mừng trở lại"}</h1>
        <p>
          {register
            ? "Khám phá tài khoản mẫu, không cần cung cấp thông tin cá nhân."
            : "Chọn vai trò để mở không gian làm việc mẫu của bạn."}
        </p>
        <div className="role-picker">
          <Button
            variant={role === "customer" ? "default" : "outline"}
            onClick={() => setRole("customer")}
          >
            <UserRound />
            Khách hàng
          </Button>
          <Button
            variant={role === "admin" ? "default" : "outline"}
            onClick={() => setRole("admin")}
          >
            <ShieldCheck />
            Quản trị viên
          </Button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label className="field">
            <span>Tài khoản mẫu</span>
            <Input
              readOnly
              value={role === "admin" ? "admin@example.invalid" : "customer@example.invalid"}
              aria-label="Tài khoản mẫu"
            />
          </label>
          <label className="field">
            <span>Mật khẩu mẫu</span>
            <Input type="password" readOnly value="demo-only" aria-label="Mật khẩu mẫu" />
          </label>
          <Button type="submit" className="w-full" size="lg">
            {register ? "Mở tài khoản demo" : "Đăng nhập demo"}
            <ArrowRight />
          </Button>
        </form>
        <div className="mt-5">
          <DemoNotice />
        </div>
        <p className="text-center mt-5 mb-0">
          {register ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
          <Link to={register ? "/login" : "/register"} className="text-primary font-semibold">
            {register ? "Đăng nhập" : "Dùng thử miễn phí"}
          </Link>
        </p>
      </div>
    </main>
  );
}
