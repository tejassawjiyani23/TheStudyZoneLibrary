import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type Profile = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  library_id: string | null;
  is_active: boolean;
  joined_at: string;
};

export type SessionData = {
  userId: string;
  email: string | null;
  profile: Profile | null;
  isAdmin: boolean;
  isStudent: boolean;
};

export function useSession() {
  return useQuery<SessionData | null>({
    queryKey: ["session"],
    queryFn: async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) return null;

      const [{ data: profile }, { data: roles }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("user_roles").select("role").eq("user_id", user.id),
      ]);

      const roleSet = new Set((roles ?? []).map((r) => r.role));
      return {
        userId: user.id,
        email: user.email ?? null,
        profile: profile as Profile | null,
        isAdmin: roleSet.has("admin"),
        isStudent: roleSet.has("student"),
      };
    },
    staleTime: 30_000,
  });
}
