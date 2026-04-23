import React, { useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { OtpInput } from "react-native-otp-entry";
import { ChevronLeft } from "lucide-react-native";
import * as Haptics from "expo-haptics";
import { authClient } from "@/lib/auth/auth-client";
import { useInvalidateSession } from "@/lib/auth/use-session";
import { useGuestStore } from "@/lib/state/guest-store";
import { theme } from "@/lib/theme";

export default function VerifyOTPScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const invalidateSession = useInvalidateSession();

  const handleVerify = async (otp: string) => {
    setError(null);
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const result = await authClient.signIn.emailOtp({
        email: email?.trim() ?? "",
        otp,
      });
      if (result.error) {
        setError(result.error.message || "Invalid code. Try again.");
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        useGuestStore.getState().setGuest(false);
        await invalidateSession();
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError(null);
    try {
      await authClient.emailOtp.sendVerificationOtp({
        email: email?.trim() ?? "",
        type: "sign-in",
      });
    } catch {
      setError("Failed to resend. Try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <LinearGradient
        colors={["#2A1F0F", "#1A1C14", theme.colors.bg]}
        locations={[0, 0.4, 1]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />

      <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
        <View style={{ flex: 1, paddingHorizontal: 28 }}>
          <Pressable
            onPress={() => router.back()}
            style={{
              marginTop: 8,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: theme.colors.surface,
              borderWidth: 0.5,
              borderColor: theme.colors.border,
              alignItems: "center",
              justifyContent: "center",
            }}>
            <ChevronLeft size={22} color={theme.colors.cream} />
          </Pressable>

          <View style={{ marginTop: 48 }}>
            <Text
              style={{
                color: theme.colors.text,
                fontFamily: theme.font.displayBold,
                fontSize: 38,
                lineHeight: 42,
                marginBottom: 12,
              }}>
              Check your{"\n"}inbox.
            </Text>
            <Text
              style={{
                color: theme.colors.textMuted,
                fontFamily: theme.font.displayItalic,
                fontSize: 16,
                lineHeight: 24,
              }}>
              We sent a 6-digit code to{"\n"}
              <Text style={{ color: theme.colors.amber }}>{email}</Text>
            </Text>
          </View>

          <View style={{ marginTop: 48 }}>
            {loading ? (
              <ActivityIndicator color={theme.colors.amber} size="large" />
            ) : (
              <OtpInput
                numberOfDigits={6}
                onFilled={handleVerify}
                type="numeric"
                focusColor={theme.colors.amber}
                theme={{
                  containerStyle: { gap: 10 },
                  pinCodeContainerStyle: {
                    width: 50,
                    height: 60,
                    borderRadius: 14,
                    borderWidth: 0.5,
                    borderColor: theme.colors.borderStrong,
                    backgroundColor: theme.colors.surface,
                  },
                  pinCodeTextStyle: {
                    color: theme.colors.text,
                    fontFamily: theme.font.display,
                    fontSize: 26,
                  },
                  focusedPinCodeContainerStyle: {
                    borderColor: theme.colors.amber,
                    backgroundColor: theme.colors.surfaceElev,
                  },
                }}
              />
            )}

            {error ? (
              <Text
                style={{
                  color: "#E8598A",
                  fontFamily: theme.font.body,
                  fontSize: 13,
                  marginTop: 16,
                }}>
                {error}
              </Text>
            ) : null}

            <Pressable
              onPress={handleResend}
              disabled={resending}
              style={{ marginTop: 28, alignSelf: "flex-start" }}>
              <Text
                style={{
                  color: resending ? theme.colors.textFaint : theme.colors.amber,
                  fontFamily: theme.font.bodyMedium,
                  fontSize: 14,
                }}>
                {resending ? "Sending…" : "Resend code"}
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
