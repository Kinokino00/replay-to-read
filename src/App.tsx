import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Navigate, Route, Routes } from "react-router";

import { supabase } from "@/integrations/supabase/client";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";
import { RequireAuth } from "@/components/RequireAuth";
import { Landing } from "@/pages/Landing";
import { AuthPage } from "@/pages/Auth";
import { Dashboard } from "@/pages/Dashboard";
import { NotFound } from "@/pages/NotFound";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/sign-in" element={<AuthPage key="signin" mode="signin" />} />
      <Route path="/sign-up" element={<AuthPage key="signup" mode="signup" />} />
      {/* Legacy path from the previous version of the app. */}
      <Route path="/auth" element={<Navigate to="/sign-in" replace />} />
      <Route
        path="/app"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export function App() {
  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "USER_UPDATED") queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  return (
    <AppErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AppRoutes />
      </QueryClientProvider>
    </AppErrorBoundary>
  );
}
