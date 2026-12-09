import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { actionGranted, AuthProvider, useAuth } from "./AuthContext";

function Probe() {
  const { setAuthUser, hasPermission } = useAuth();
  return (
    <>
      <button type="button" onClick={() => setAuthUser({ role: "admin" })}>
        admin
      </button>
      <button
        type="button"
        onClick={() =>
          setAuthUser({
            role: "hr",
            permissions: { show: { update: true }, timecard: { approve: true } },
          })
        }
      >
        hr
      </button>
      <span data-testid="admin-delete">{String(hasPermission("payroll", "delete"))}</span>
      <span data-testid="show-edit">{String(hasPermission("show", "edit"))}</span>
      <span data-testid="alias-view">{String(hasPermission("employeemaster", "view"))}</span>
      <span data-testid="show-delete">{String(hasPermission("show", "delete"))}</span>
      <span data-testid="timecard-view">{String(hasPermission("TimeCard", "view"))}</span>
    </>
  );
}

describe("actionGranted", () => {
  it("denies an empty permission block", () => {
    expect(actionGranted(null, "view")).toBe(false);
    expect(actionGranted(undefined, "edit")).toBe(false);
  });

  it("honours direct flags and the edit/add/view aliases", () => {
    expect(actionGranted({ view: true }, "view")).toBe(true);
    expect(actionGranted({ can_edit: true }, "edit")).toBe(true);
    expect(actionGranted({ update: true }, "edit")).toBe(true);
    expect(actionGranted({ create: true }, "add")).toBe(true);
    expect(actionGranted({ approve: true }, "view")).toBe(true);
    expect(actionGranted({ view: true }, "delete")).toBe(false);
  });
});

describe("hasPermission", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("grants every action to an admin and maps HR permissions", () => {
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>
    );

    expect(screen.getByTestId("admin-delete").textContent).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "admin" }));
    expect(screen.getByTestId("admin-delete").textContent).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "hr" }));
    expect(screen.getByTestId("admin-delete").textContent).toBe("false");
    expect(screen.getByTestId("show-edit").textContent).toBe("true");
    expect(screen.getByTestId("alias-view").textContent).toBe("true");
    expect(screen.getByTestId("show-delete").textContent).toBe("false");
    expect(screen.getByTestId("timecard-view").textContent).toBe("true");
  });
});
