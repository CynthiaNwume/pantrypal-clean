// components/SessionGate.tsx
import type { Session } from "@supabase/supabase-js";
import { Slot, useRouter, useSegments } from "expo-router";
import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function SessionGate() {
  const router = useRouter();
  const segments = useSegments();

  const [isReady, setIsReady] = useState(false);

  // ⭐ FIXED: properly typed state
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setIsReady(true);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session ?? null);
    });
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const group = segments[0];
    const inAuthGroup = group === "(auth)";
    const inOnboarding = group === "(onboarding)";
    const inSplashOrWelcome = group === undefined;

    // Logged out → only allow splash, welcome, or auth
    if (!session) {
      if (!inAuthGroup && !inSplashOrWelcome) {
        router.replace("/welcome");
      }
      return;
    }

    // Logged in → redirect to Home
    if (session && (inAuthGroup || inSplashOrWelcome)) {
      router.replace("/(main)/home");
    }
  }, [isReady, session, segments]);

  if (!isReady) return null;

  return <Slot />;
}
