import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";

const VISIT_SESSION_KEY = "tlg-website-visit-recorded";

function hasCountedThisSession() {
  try {
    return window.sessionStorage.getItem(VISIT_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markCountedThisSession() {
  try {
    window.sessionStorage.setItem(VISIT_SESSION_KEY, "1");
  } catch {
    // The counter still works for this page when browser storage is unavailable.
  }
}

async function readWebsiteVisits() {
  const { data, error } = await supabase
    .from("site_visit_totals")
    .select("total")
    .eq("id", "website")
    .single();

  if (error) throw error;
  return data.total;
}

async function recordWebsiteVisit() {
  const { data, error } = await supabase.rpc("record_site_visit");

  if (error) throw error;
  if (typeof data !== "number" || !Number.isSafeInteger(data)) {
    throw new Error("The website visit total is invalid.");
  }

  markCountedThisSession();
  return data;
}

export function VisitorCounter({ language }: { language: "vi" | "en" }) {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const request = useRef<Promise<number> | null>(null);

  useEffect(() => {
    request.current ??= hasCountedThisSession() ? readWebsiteVisits() : recordWebsiteVisit();

    request.current.then(setVisitorCount).catch((error: unknown) => {
      console.warn("Không thể tải tổng lượt truy cập website.", error);
    });
  }, []);

  return (
    <div className="container visitor-counter" aria-live="polite" aria-atomic="true">
      <Eye size={15} aria-hidden="true" />
      <span>
        <strong>
          {visitorCount === null
            ? "—"
            : new Intl.NumberFormat(language === "en" ? "en-US" : "vi-VN").format(visitorCount)}
        </strong>
        <small>{language === "en" ? "TOTAL WEBSITE VISITS" : "LƯỢT TRUY CẬP TOÀN WEBSITE"}</small>
      </span>
    </div>
  );
}
