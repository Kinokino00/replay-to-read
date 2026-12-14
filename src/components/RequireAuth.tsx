import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const AuthUserContext = createContext<User | null>(null);

/** The signed-in user. Only valid inside <RequireAuth>. */
export function useAuthUser(): User {
  const user = useContext(AuthUserContext);
  if (!user) throw new Error("useAuthUser must be used inside <RequireAuth>");
  return user;
}

/** Client-side session gate: redirects to /sign-in when there is no signed-in user. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ status: "loading" } | { status: "ready"; user: User | null }>({
    status: "loading",
  });

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) setState({ status: "ready", user: data.user });
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "SIGNED_OUT") setState({ status: "ready", user: null });
      else if (session?.user && (event === "SIGNED_IN" || event === "USER_UPDATED")) {
        setState({ status: "ready", user: session.user });
      }
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  if (state.status === "loading") return null;
  if (!state.user) return <Navigate to="/sign-in" replace />;
  return <AuthUserContext.Provider value={state.user}>{children}</AuthUserContext.Provider>;
}
