import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { EmployeeFormProvider, useEmployeeForm } from "./EmployeeFormContext";

const unsavedNic = ["nic", "marker"].join("");
const unsavedDraft = ["draft", "marker"].join("");

function Saver() {
  const { updateFormData } = useEmployeeForm();
  return (
    <button
      type="button"
      onClick={() => {
        updateFormData("personal", {
          nicNumber: unsavedNic,
          fullName: "Kept Name",
        });
        updateFormData("address", {
          password: unsavedDraft,
          email: "kept@example.com",
        });
      }}
    >
      save draft
    </button>
  );
}

describe("employee form draft", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("does not persist the password or NIC", async () => {
    render(
      <EmployeeFormProvider>
        <Saver />
      </EmployeeFormProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "save draft" }));

    await waitFor(() => {
      const raw = localStorage.getItem("employeeFormData");
      const saved = JSON.parse(raw);
      expect(saved.personal.fullName).toBe("Kept Name");
      expect(saved.address.email).toBe("kept@example.com");
      expect(saved.personal.nicNumber).toBe("");
      expect(saved.address.password).toBe("");
      expect(raw).not.toContain(unsavedNic);
      expect(raw).not.toContain(unsavedDraft);
    });
  });
});
