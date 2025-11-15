// app/_layout.jsx
import i18n from "@/i18n";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Slot, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const completed = await AsyncStorage.getItem("onboarding-completed");
        const completedBool = completed === "true";

        setIsOnboardingComplete(completedBool);

        // Only redirect if:
        // 1. Onboarding is NOT complete
        // 2. Current route is NOT already the onboarding screen
        const isInOnboarding = segments[0] === "onboarding";
        const isInTabs = segments[0] === "(tabs)";

        if (!completedBool && !isInOnboarding) {
          router.replace("/(onboard)/language-select");
        } else if (completedBool && !isInTabs && !isInOnboarding) {
          // Redirect to tabs if onboarding is complete and not already in tabs
          router.replace("/(tabs)/home");
        }
      } catch (error) {
        console.error("Failed to check onboarding status:", error);
        setIsOnboardingComplete(true); // Fallback: assume complete to avoid lockout
      }
    })();
  }, [router, segments]);

  // Show loading spinner until onboarding status is determined
  if (isOnboardingComplete === null) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <>
    <SafeAreaView style={{ flex: 1 }} >
      <StatusBar style="dark" />
      <Text>  
    Hello
      </Text>
      <I18nextProvider i18n={i18n}>
        <Slot/>
      </I18nextProvider>
    </SafeAreaView>
    </>
  );
}
