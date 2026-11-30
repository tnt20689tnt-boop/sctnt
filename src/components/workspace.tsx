import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  HardDrive,
  Activity,
  Settings,
  Users,
  CreditCard,
  Server,
  LogOut,
  CloudUpload,
  Bell,
  ShieldCheck,
  Download,
  MoreHorizontal,
  Plus,
  Search,
  CheckCircle2,
  ArrowUpRight,
  LockKeyhole,
  Clock3,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import { Brand } from "@/components/brand";
import { DemoNotice } from "@/components/public-sections";
import { useDemo } from "@/components/demo-provider";
import { canView, customers, plans, type DemoRole } from "@/lib/demo";
type CustomerPage = "overview" | "backups" | "activity" | "settings";
type AdminPage = "overview" | "customers" | "plans" | "system";
const customerNav = [
  { to: "/dashboard" as const, label: "Tổng quan", icon: LayoutDashboard },
  { to: "/dashboard/backups" as const, label: "Bản sao lưu", icon: HardDrive },
  { to: "/dashboard/activity" as const, label: "Lịch sử hoạt động", icon: Activity },
  { to: "/dashboard/settings" as const, label: "Cài đặt tài khoản", icon: Settings },
];
const adminNav = [
  { to: "/admin" as const, label: "Tổng quan", icon: LayoutDashboard },
  { to: "/admin/customers" as const, label: "Khách hàng", icon: Users },
  { to: "/admin/plans" as const, label: "Gói dịch vụ", icon: CreditCard },
  { to: "/admin/system" as const, label: "Trạng thái hệ thống", icon: Server },
];
export function Workspace({ area, page }: { area: DemoRole; page: CustomerPage | AdminPage }) {
  const { role, setRole } = useDemo();
  const navigate = useNavigate();
  const nav = area === "admin" ? adminNav : customerNav;
  const logout = () => {
    setRole(null);
    void navigate({ to: "/login" });
  };
  if (!canView(role, area))
    return (
      <main className="auth-wrap">
        <div className="auth-panel">
          <ShieldCheck className="text-primary mb-5" size={32} />
          <h1>{role ? "Khu vực dành riêng" : "Mở không gian demo"}</h1>
          <p>
            {role
              ? "Vai trò hiện tại không có quyền xem khu vực này. Bạn có thể đổi vai trò tại trang đăng nhập demo."
              : "Vui lòng chọn vai trò phù hợp để khám phá dữ liệu và thao tác mẫu."}
          </p>
          <Button asChild className="w-full">
            <Link to="/login">
              Chọn vai trò demo
              <ArrowUpRight />
            </Link>
          </Button>
          <div className="mt-5">
            <DemoNotice />
          </div>
        </div>
      </main>
    );
  return (
    <div className="workspace">
      <aside className="sidebar">
        <Brand />
        <div className="sidebar-label">
          {area === "admin" ? "Quản trị nền tảng" : "Không gian của bạn"}
        </div>
        <nav className="sidebar-nav">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "active" }}
              activeOptions={{ exact: true }}
            >
              <n.icon />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-end">
          <div className="demo-notice mb-4">
            <ShieldCheck />
            <span>{area === "admin" ? "Quản trị viên mẫu" : "Gói Chuyên nghiệp mẫu"}</span>
          </div>
          <Button variant="ghost" className="w-full justify-start" onClick={logout}>
            <LogOut />
            Đăng xuất demo
          </Button>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="workspace-top">
          <span className="font-semibold">
            {area === "admin" ? "Trung tâm quản trị" : "Không gian khách hàng"}{" "}
            <span className="sample-label ml-2">DEMO</span>
          </span>
          <div className="user-chip">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Thông báo"
              onClick={() => toast.info("Không có thông báo mới trong phiên demo.")}
            >
              <Bell />
            </Button>
            <div className="avatar">{area === "admin" ? "QT" : "KH"}</div>
            <span>{area === "admin" ? "Quản trị viên" : "Khách hàng mẫu"}</span>
            <Button variant="ghost" size="icon" aria-label="Đăng xuất demo" onClick={logout}>
              <LogOut />
            </Button>
          </div>
        </header>
        <nav className="mobile-work-nav">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "active" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <main className="workspace-body">
          <DemoNotice />
          {area === "admin" ? (
            <AdminContent page={page as AdminPage} />
          ) : (
            <CustomerContent page={page as CustomerPage} />
          )}
        </main>
      </div>
    </div>
  );
}
function Heading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="workspace-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
function Stat({
  title,
  value,
  note,
  icon: Icon,
}: {
  title: string;
  value: string;
  note: string;
  icon: typeof HardDrive;
}) {
  return (
    <div className="stat">
      <div className="stat-top">
        {title}
        <Icon />
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}
function Chart({ revenue = false }: { revenue?: boolean }) {
  return (
    <div
      className="chart"
      aria-label={revenue ? "Biểu đồ doanh thu mẫu" : "Biểu đồ dung lượng sao lưu mẫu"}
    >
      {[42, 60, 48, 78, 66, 87, 95].map((h, i) => (
        <div className="chart-column" key={i}>
          <div className={`chart-bar bar-${h}`} />
          <span>{revenue ? `T${i + 5}` : ["T2", "T3", "T4", "T5", "T6", "T7", "CN"][i]}</span>
        </div>
      ))}
    </div>
  );
}
function CustomerContent({ page }: { page: CustomerPage }) {
  const { addBackup, backups } = useDemo();
  const [selection, setSelection] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const makeBackup = () => {
    addBackup();
    toast.success("Đã thêm bản sao lưu mẫu. Không có tệp thật được sao lưu.");
  };
  const visible = backups.filter(
    (b) =>
      b.name.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi")) &&
      (filter === "all" || b.device === filter),
  );
  if (page === "settings") return <AccountSettings />;
  if (page === "activity")
    return (
      <>
        <Heading
          title="Lịch sử hoạt động"
          description="Theo dõi các sự kiện trong tài khoản mẫu."
        />
        <div className="panel">
          {backups.map((b, i) => (
            <div className="activity-item" key={b.id}>
              <div className="feature-icon">
                <CheckCircle2 />
              </div>
              <div>
                <strong>Sao lưu mẫu hoàn tất</strong>
                <p>
                  {b.name} · {b.size} · {b.device}
                </p>
              </div>
              <time>{i === 0 ? "Gần nhất" : b.date.split(" · ")[0]}</time>
            </div>
          ))}
          <div className="activity-item">
            <div className="feature-icon">
              <LockKeyhole />
            </div>
            <div>
              <strong>Đăng nhập tài khoản demo</strong>
              <p>Phiên trải nghiệm trên trình duyệt hiện tại</p>
            </div>
            <time>Phiên hiện tại</time>
          </div>
        </div>
      </>
    );
  return (
    <>
      <Heading
        title={page === "overview" ? "Xin chào, khách hàng mẫu" : "Bản sao lưu của bạn"}
        description={
          page === "overview"
            ? "Mọi dữ liệu mẫu của bạn đang được quản lý tại đây."
            : "Quản lý và xem các phiên bản sao lưu minh họa."
        }
      >
        <Button onClick={makeBackup}>
          <Plus />
          Tạo bản sao lưu mẫu
        </Button>
      </Heading>
      {page === "overview" && (
        <>
          <div className="stats-grid">
            <Stat
              title="Dung lượng đã sử dụng"
              value="128 GB"
              note="25,6% của 500 GB mẫu"
              icon={HardDrive}
            />
            <Stat
              title="Bản sao lưu"
              value={String(backups.length)}
              note="Dữ liệu minh họa"
              icon={CloudUpload}
            />
            <Stat title="Thiết bị" value="2" note="Thiết bị mẫu" icon={Server} />
            <Stat
              title="Lần sao lưu gần nhất"
              value="08:30"
              note="30 tháng 11, 2026 · Mẫu"
              icon={Clock3}
            />
          </div>
          <div className="dashboard-grid">
            <div className="panel">
              <div className="panel-heading">
                <h2>Dung lượng sao lưu</h2>
                <span className="sample-label">7 ngày · Mẫu</span>
              </div>
              <Chart />
            </div>
            <div className="panel text-center">
              <div className="panel-heading">
                <h2>Dung lượng gói dịch vụ</h2>
                <span className="badge">Chuyên nghiệp</span>
              </div>
              <div className="usage-ring">25,6%</div>
              <p className="text-xs text-muted-foreground">128 GB đã dùng / 500 GB mẫu</p>
              <Button variant="link" asChild>
                <Link to="/pricing">
                  Xem gói dịch vụ
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </>
      )}
      <div className="panel">
        <div className="panel-heading">
          <h2>{page === "overview" ? "Bản sao lưu gần đây" : "Danh sách bản sao lưu"}</h2>
          {page === "overview" && (
            <Button variant="link" asChild>
              <Link to="/dashboard/backups">
                Xem tất cả
                <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        {page === "backups" && (
          <div className="toolbar">
            <div className="search-field w-full">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bản sao lưu..."
                aria-label="Tìm bản sao lưu"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Lọc thiết bị"
            >
              <option value="all">Tất cả thiết bị</option>
              <option>Laptop văn phòng</option>
              <option>Máy tính cá nhân</option>
              <option>Thiết bị demo</option>
            </select>
          </div>
        )}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>TÊN BẢN SAO LƯU</th>
                <th>THIẾT BỊ</th>
                <th>DUNG LƯỢNG</th>
                <th>THỜI GIAN</th>
                <th>TRẠNG THÁI</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {visible.map((b) => (
                <tr key={b.id}>
                  <td>
                    <span className="flex items-center gap-2">
                      <HardDrive size={15} className="text-primary" />
                      {b.name}
                    </span>
                  </td>
                  <td>{b.device}</td>
                  <td>{b.size}</td>
                  <td>{b.date}</td>
                  <td>
                    <span className="badge">
                      <CheckCircle2 size={11} />
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Xem ${b.name}`}
                      onClick={() => setSelection(b.id)}
                    >
                      <MoreHorizontal />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <div className="empty-state">Không tìm thấy bản sao lưu.</div>}
        </div>
      </div>
      <Dialog
        open={selection !== null}
        onOpenChange={(v) => {
          if (!v) setSelection(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{backups.find((b) => b.id === selection)?.name}</DialogTitle>
            <DialogDescription>Chi tiết bản sao lưu mẫu · Không có tệp thật.</DialogDescription>
          </DialogHeader>
          <dl className="text-sm space-y-3">
            <div>Thiết bị: {backups.find((b) => b.id === selection)?.device}</div>
            <div>Dung lượng mẫu: {backups.find((b) => b.id === selection)?.size}</div>
            <div>Trạng thái: Hoàn tất (minh họa)</div>
          </dl>
          <Button
            onClick={() =>
              toast.info("Chỉ xem trước thao tác khôi phục. Không có dữ liệu thật để tải xuống.")
            }
          >
            <Download />
            Xem trước khôi phục
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
function AccountSettings() {
  const { notifications, setNotifications } = useDemo();
  const [auto, setAuto] = useState(true);
  const [frequency, setFrequency] = useState("daily");
  return (
    <>
      <Heading
        title="Cài đặt tài khoản"
        description="Tùy chỉnh trải nghiệm trong phiên demo hiện tại."
      />
      <div className="settings-grid">
        <div className="panel">
          <h2 className="mb-6">Thông tin tài khoản mẫu</h2>
          <label className="field">
            <span>Tên hiển thị</span>
            <Input value="Khách hàng mẫu" readOnly />
          </label>
          <label className="field">
            <span>Email mẫu</span>
            <Input value="customer@example.invalid" readOnly />
          </label>
          <p className="text-xs text-muted-foreground">
            Không nhập hoặc lưu thông tin cá nhân trong bản thử nghiệm.
          </p>
        </div>
        <div className="panel">
          <h2 className="mb-6">Tùy chọn sao lưu mẫu</h2>
          <label className="system-row">
            <span>
              <strong>Sao lưu tự động</strong>
              <p>Chỉ thay đổi giao diện demo</p>
            </span>
            <input
              type="checkbox"
              checked={auto}
              onChange={(e) => setAuto(e.target.checked)}
              aria-label="Sao lưu tự động mẫu"
              className="accent-primary size-4"
            />
          </label>
          <label className="system-row">
            <span>
              <strong>Thông báo hoạt động</strong>
              <p>Không gửi email hoặc thông báo thật</p>
            </span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              aria-label="Thông báo hoạt động mẫu"
              className="accent-primary size-4"
            />
          </label>
          <label className="field mt-5">
            <span>Tần suất mẫu</span>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full"
            >
              <option value="daily">Hằng ngày</option>
              <option value="weekly">Hằng tuần</option>
            </select>
          </label>
          <Button
            onClick={() =>
              toast.success("Đã áp dụng tùy chọn cho phiên demo; không lưu lên máy chủ.")
            }
          >
            Áp dụng tùy chọn mẫu
          </Button>
        </div>
      </div>
    </>
  );
}
function AdminContent({ page }: { page: AdminPage }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [rows, setRows] = useState(customers);
  const [editing, setEditing] = useState<string | null>(null);
  const [planRows, setPlanRows] = useState(plans);
  const [price, setPrice] = useState("");
  const toggle = (name: string) =>
    setRows((old) =>
      old.map((c) =>
        c.name === name ? { ...c, status: c.status === "Hoạt động" ? "Tạm dừng" : "Hoạt động" } : c,
      ),
    );
  if (page === "system")
    return (
      <>
        <Heading
          title="Trạng thái hệ thống"
          description="Các chỉ số dưới đây hoàn toàn là dữ liệu minh họa."
        />
        <div className="stats-grid">
          <Stat title="Dịch vụ mô phỏng" value="4 / 4" note="Chỉ số mẫu" icon={Server} />
          <Stat title="Độ trễ mẫu" value="42 ms" note="Không đo hệ thống thật" icon={Activity} />
          <Stat title="Tác vụ mẫu" value="12" note="Không chạy sao lưu thật" icon={CloudUpload} />
          <Stat
            title="Mạng & máy chủ"
            value="Chưa nối"
            note="Không thay đổi cấu hình"
            icon={ShieldCheck}
          />
        </div>
        <div className="panel">
          <h2 className="mb-3">Tổng quan dịch vụ mẫu</h2>
          {[
            "Giao diện khách hàng",
            "Giao diện quản trị",
            "Dịch vụ sao lưu (mô phỏng)",
            "Lưu trữ dữ liệu (mô phỏng)",
          ].map((s) => (
            <div className="system-row" key={s}>
              <div>
                <strong>{s}</strong>
                <p>Trạng thái hiển thị minh họa</p>
              </div>
              <span className="badge">
                <CheckCircle2 size={12} />
                Bình thường · Mẫu
              </span>
            </div>
          ))}
          <div className="system-row">
            <div>
              <strong>Máy chủ Dell R630</strong>
              <p>Chưa kết nối · Không mở cổng Internet</p>
            </div>
            <span className="badge pending">Chưa triển khai</span>
          </div>
          <Button
            className="mt-5"
            variant="outline"
            onClick={() => toast.info("Đã làm mới hiển thị mẫu. Không có kiểm tra máy chủ thật.")}
          >
            <RefreshCw />
            Làm mới dữ liệu mẫu
          </Button>
        </div>
      </>
    );
  if (page === "plans")
    return (
      <>
        <Heading
          title="Quản lý gói dịch vụ"
          description="Giá và giới hạn minh họa; chưa mở bán hoặc nhận thanh toán."
        />
        <div className="pricing-grid">
          {planRows.map((p) => (
            <div className="price-card" key={p.name}>
              <span className="sample-label mb-4">Gói mẫu</span>
              <h3>{p.name}</h3>
              <div className="price-value">
                {p.price}đ<small> / tháng</small>
              </div>
              <p>{p.storage} dung lượng mẫu</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <CheckCircle2 />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setEditing(p.name);
                  setPrice(p.price.replaceAll(".", ""));
                }}
              >
                <Settings />
                Chỉnh giá mẫu
              </Button>
            </div>
          ))}
        </div>
        <Dialog
          open={editing !== null}
          onOpenChange={(v) => {
            if (!v) setEditing(null);
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Gói {editing}</DialogTitle>
              <DialogDescription>
                Chỉ cập nhật hiển thị trong phiên này, không thay đổi dịch vụ thật.
              </DialogDescription>
            </DialogHeader>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPlanRows((old) =>
                  old.map((p) =>
                    p.name === editing
                      ? { ...p, price: new Intl.NumberFormat("vi-VN").format(Number(price)) }
                      : p,
                  ),
                );
                setEditing(null);
                toast.success("Đã cập nhật giá mẫu cho phiên hiện tại.");
              }}
            >
              <label className="field">
                <span>Giá minh họa (VNĐ / tháng)</span>
                <Input
                  type="number"
                  required
                  min="0"
                  step="1000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </label>
              <Button type="submit">Áp dụng giá mẫu</Button>
            </form>
          </DialogContent>
        </Dialog>
      </>
    );
  const filtered = rows.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === "all" || c.status === status),
  );
  return (
    <>
      <Heading
        title={page === "overview" ? "Tổng quan nền tảng" : "Quản lý khách hàng"}
        description={
          page === "overview"
            ? "Một góc nhìn toàn diện về hoạt động SafeCloudTNT — dữ liệu mẫu."
            : "Danh sách tài khoản hư cấu; không có dữ liệu khách hàng thật."
        }
      />
      {page === "overview" && (
        <>
          <div className="stats-grid">
            <Stat title="Tổng khách hàng" value="128" note="+12 trong tháng · Mẫu" icon={Users} />
            <Stat
              title="Dung lượng sử dụng"
              value="4,8 TB"
              note="24% tổng dung lượng mẫu"
              icon={HardDrive}
            />
            <Stat
              title="Doanh thu tháng"
              value="28,6 tr"
              note="VNĐ · Không có giao dịch thật"
              icon={CreditCard}
            />
            <Stat
              title="Dịch vụ mẫu"
              value="Bình thường"
              note="Không đo hệ thống thực tế"
              icon={Server}
            />
          </div>
          <div className="dashboard-grid">
            <div className="panel">
              <div className="panel-heading">
                <h2>Doanh thu minh họa</h2>
                <span className="sample-label">Tháng 5 – 11 / 2026</span>
              </div>
              <Chart revenue />
            </div>
            <div className="panel">
              <h2 className="mb-4">Phân bổ gói dịch vụ mẫu</h2>
              {[
                { name: "Cá nhân", count: "76 tài khoản" },
                { name: "Chuyên nghiệp", count: "40 tài khoản" },
                { name: "Doanh nghiệp", count: "12 tài khoản" },
              ].map((p) => (
                <div className="system-row" key={p.name}>
                  <strong>{p.name}</strong>
                  <span className="text-xs text-muted-foreground">{p.count}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      <div className="panel">
        <div className="panel-heading">
          <h2>{page === "overview" ? "Khách hàng gần đây" : "Tài khoản mẫu"}</h2>
          {page === "overview" && (
            <Button variant="link" asChild>
              <Link to="/admin/customers">
                Xem tất cả
                <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        {page === "customers" && (
          <div className="toolbar">
            <Input
              className="search-field"
              placeholder="Tìm tài khoản mẫu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Tìm tài khoản mẫu"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              aria-label="Lọc trạng thái"
            >
              <option value="all">Tất cả trạng thái</option>
              <option>Hoạt động</option>
              <option>Tạm dừng</option>
            </select>
          </div>
        )}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>KHÁCH HÀNG</th>
                <th>GÓI DỊCH VỤ</th>
                <th>DUNG LƯỢNG</th>
                <th>TRẠNG THÁI</th>
                {page === "customers" && <th>THAO TÁC MẪU</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.name}>
                  <td>
                    {c.name}
                    <div className="text-[10px] text-muted-foreground font-normal">{c.email}</div>
                  </td>
                  <td>{c.plan}</td>
                  <td>{c.usage}</td>
                  <td>
                    <span className={`badge ${c.status === "Tạm dừng" ? "pending" : ""}`}>
                      {c.status}
                    </span>
                  </td>
                  {page === "customers" && (
                    <td>
                      <Button variant="outline" size="sm" onClick={() => toggle(c.name)}>
                        {c.status === "Hoạt động" ? "Tạm dừng mẫu" : "Kích hoạt mẫu"}
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">Không tìm thấy tài khoản mẫu.</div>
          )}
        </div>
      </div>
    </>
  );
}
