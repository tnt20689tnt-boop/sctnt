import { createContext, useContext, useState, type ReactNode } from "react";
import { initialBackups, type DemoRole } from "@/lib/demo";
type Backup = (typeof initialBackups)[number];
const DemoContext = createContext<{
  role: DemoRole | null;
  setRole: (role: DemoRole | null) => void;
  backups: Backup[];
  addBackup: () => void;
  notifications: boolean;
  setNotifications: (value: boolean) => void;
} | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole | null>(null);
  const [backups, setBackups] = useState(initialBackups);
  const [notifications, setNotifications] = useState(true);
  const addBackup = () =>
    setBackups((rows) => [
      {
        id: `BK-DEMO-${rows.length}`,
        name: "Bản sao lưu mẫu mới",
        device: "Thiết bị demo",
        size: "0 GB",
        date: "Phiên chạy thử hiện tại",
        status: "Hoàn tất",
      },
      ...rows,
    ]);
  return (
    <DemoContext.Provider
      value={{ role, setRole, backups, addBackup, notifications, setNotifications }}
    >
      {children}
    </DemoContext.Provider>
  );
}
export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("DemoProvider is required");
  return value;
}
