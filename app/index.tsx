// app/index.tsx
// This simply forwards the app to the splash screen on startup.

import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/splash" />;
}
