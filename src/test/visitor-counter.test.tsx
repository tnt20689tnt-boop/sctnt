import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { VisitorCounter } from "@/components/visitor-counter";
import { supabase } from "@/integrations/supabase/client";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: vi.fn(),
    rpc: vi.fn(),
  },
}));

const supabaseMock = supabase as unknown as {
  from: ReturnType<typeof vi.fn>;
  rpc: ReturnType<typeof vi.fn>;
};

describe("Public website visit counter", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.clearAllMocks();
  });

  it("counts one visit per browser session, even after viewing another page", async () => {
    supabaseMock.rpc.mockResolvedValue({ data: 405, error: null });

    const firstPage = render(<VisitorCounter language="vi" />);
    expect(await screen.findByText("405")).toBeInTheDocument();
    expect(supabaseMock.rpc).toHaveBeenCalledTimes(1);
    firstPage.unmount();

    const single = vi.fn().mockResolvedValue({ data: { total: 405 }, error: null });
    const eq = vi.fn().mockReturnValue({ single });
    const select = vi.fn().mockReturnValue({ eq });
    supabaseMock.from.mockReturnValue({ select });

    render(<VisitorCounter language="vi" />);
    expect(await screen.findByText("405")).toBeInTheDocument();
    expect(supabaseMock.rpc).toHaveBeenCalledTimes(1);
    expect(supabaseMock.from).toHaveBeenCalledWith("site_visit_totals");
  });

  it("counts a visit again in a new browser session", async () => {
    supabaseMock.rpc.mockResolvedValue({ data: 406, error: null });

    const firstSession = render(<VisitorCounter language="vi" />);
    expect(await screen.findByText("406")).toBeInTheDocument();
    firstSession.unmount();

    window.sessionStorage.clear();
    render(<VisitorCounter language="vi" />);

    expect(await screen.findByText("406")).toBeInTheDocument();
    expect(supabaseMock.rpc).toHaveBeenCalledTimes(2);
  });
});
