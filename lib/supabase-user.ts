import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase/client";

async function fetchCurrentUserId(): Promise<string | null> {
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

// Shared across any hook that needs to scope a Supabase query to the signed-in
// user. Cached indefinitely — app/_layout.tsx invalidates all queries on
// SIGNED_IN / SIGNED_OUT, which naturally refreshes this too.
export function useCurrentUserId() {
  return useQuery({
    queryKey: ["auth-user-id"],
    queryFn: fetchCurrentUserId,
    staleTime: Infinity,
  });
}
