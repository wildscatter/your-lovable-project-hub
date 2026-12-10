import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import posthog from "@/lib/posthog";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const identifiedId = useRef<string | null>(null);

  // Identify once when the user becomes known; reset only on a real logout.
  const syncPostHogIdentity = (nextUser: User | null) => {
    if (!posthog.__loaded) return;
    if (nextUser) {
      if (identifiedId.current === nextUser.id) return;
      if (identifiedId.current) posthog.reset();
      const meta = (nextUser.user_metadata ?? {}) as Record<string, unknown>;
      const name = meta.full_name ?? meta.name;
      posthog.identify(nextUser.id, {
        ...(nextUser.email ? { email: nextUser.email } : {}),
        ...(typeof name === "string" && name ? { name } : {}),
      });
      identifiedId.current = nextUser.id;
    } else if (identifiedId.current) {
      posthog.reset();
      identifiedId.current = null;
    }
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        syncPostHogIdentity(session?.user ?? null);
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      syncPostHogIdentity(session?.user ?? null);
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
