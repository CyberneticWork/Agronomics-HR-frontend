import { beforeEach, describe, expect, it } from "vitest";
import {
  clearSession,
  getToken,
  setToken,
  tokenExpiresInMs,
} from "./TokenService";

function jwt(payload) {
  const encode = (value) =>
    btoa(JSON.stringify(value))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  return `${encode({ alg: "none", typ: "JWT" })}.${encode(payload)}.sig`;
}

describe("TokenService", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it("stores and reads a token that has not expired", () => {
    const token = jwt({ exp: Math.floor(Date.now() / 1000) + 3600 });
    setToken(token);
    expect(getToken()).toBe(token);
    expect(tokenExpiresInMs(token)).toBeGreaterThan(0);
  });

  it("drops an expired token", () => {
    const token = jwt({ exp: Math.floor(Date.now() / 1000) - 30 });
    localStorage.setItem("token", token);
    expect(getToken()).toBeNull();
    expect(localStorage.getItem("token")).toBeNull();
    expect(tokenExpiresInMs(token)).toBeLessThan(0);
  });

  it("keeps a token that carries no expiry", () => {
    const token = jwt({ sub: "hr" });
    setToken(token);
    expect(getToken()).toBe(token);
    expect(tokenExpiresInMs(token)).toBeNull();
  });

  it("clears the HR token and the cybernetic admin token on logout", () => {
    localStorage.setItem("token", "hr-token");
    localStorage.setItem("cybernetic_admin_token", "admin-token");
    localStorage.setItem("user", "{\"id\":1}");
    sessionStorage.setItem("cybernetic_admin_token", "admin-session");

    clearSession();

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("cybernetic_admin_token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
    expect(sessionStorage.getItem("cybernetic_admin_token")).toBeNull();
  });

  it("removes the token when setToken is called with an empty value", () => {
    setToken("abc.def.ghi");
    setToken(null);
    expect(localStorage.getItem("token")).toBeNull();
  });
});
