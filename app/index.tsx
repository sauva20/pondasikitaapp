import { Redirect } from "expo-router";

export default function Index() {
  // Fungsi file ini HANYA untuk melempar user langsung ke folder (tabs)
  return <Redirect href="/(tabs)" />;
}
