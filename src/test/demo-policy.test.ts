import { describe, it, expect } from "vitest";
import { canView, demoPolicy } from "@/lib/demo";
describe("SafeCloudTNT demo boundaries", () => {
  it("does not store real customer data", () => {
    expect(demoPolicy.storesCustomerData).toBe(false);
  });
  it("does not process payments", () => {
    expect(demoPolicy.processesPayments).toBe(false);
  });
  it("does not connect the backup server", () => {
    expect(demoPolicy.connectsBackupServer).toBe(false);
  });
  it("does not change network configuration", () => {
    expect(demoPolicy.changesNetwork).toBe(false);
  });
  it("restricts the admin interface to the admin demo role", () => {
    expect(canView("customer", "admin")).toBe(false);
    expect(canView(null, "admin")).toBe(false);
    expect(canView("admin", "admin")).toBe(true);
  });
  it("restricts the customer interface to the customer demo role", () => {
    expect(canView("admin", "customer")).toBe(false);
    expect(canView(null, "customer")).toBe(false);
    expect(canView("customer", "customer")).toBe(true);
  });
});
