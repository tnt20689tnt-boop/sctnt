import { Cloud, Shield } from "lucide-react";
import { Link } from "@tanstack/react-router";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="SafeCloudTNT — Trang chủ">
      <span className="brand-mark">
        <Cloud className="cloud" />
        <Shield className="shield" />
        <b>TNT</b>
      </span>
      <span>
        SafeCloud<em>TNT</em>
      </span>
    </Link>
  );
}
