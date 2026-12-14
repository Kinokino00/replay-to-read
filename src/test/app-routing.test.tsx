import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: () => {} } } })),
    },
  },
}));

import { App } from "@/App";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("App routing", () => {
  it("renders the landing page at /", () => {
    renderAt("/");
    expect(screen.getByText("© 2026 Video Speed Reader")).toBeInTheDocument();
  });

  it("renders sign in at /sign-in", () => {
    renderAt("/sign-in");
    expect(screen.getByRole("heading", { name: "Sign in / 登入" })).toBeInTheDocument();
  });

  it("renders sign up at /sign-up", () => {
    renderAt("/sign-up");
    expect(screen.getByRole("heading", { name: "Create account / 註冊" })).toBeInTheDocument();
  });

  it("redirects /app to sign in when signed out", async () => {
    renderAt("/app");
    expect(await screen.findByRole("heading", { name: "Sign in / 登入" })).toBeInTheDocument();
  });

  it("shows 404 for unknown paths", () => {
    renderAt("/nope");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});
