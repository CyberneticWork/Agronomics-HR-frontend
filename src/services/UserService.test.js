import { beforeEach, describe, expect, it } from "vitest";
import { SESSION_EXPIRED_EVENT } from "./TokenService";
import { getUser } from "./UserService";

describe("getUser", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it("clears the auth token when stored user JSON is corrupt", () => {
    localStorage.setItem("token", "hr-token");
    localStorage.setItem("cybernetic_admin_token", "admin-token");
    sessionStorage.setItem("cybernetic_admin_token", "admin-session");
    localStorage.setItem("user", "{");
    const reasons = [];
    const onExpired = (event) => reasons.push(event.detail.reason);
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);

    expect(getUser()).toBeNull();
    window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
    expect(reasons).toEqual(["corrupt"]);
    expect(localStorage.getItem("user")).toBeNull();
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("cybernetic_admin_token")).toBeNull();
    expect(sessionStorage.getItem("cybernetic_admin_token")).toBeNull();
  });
});
