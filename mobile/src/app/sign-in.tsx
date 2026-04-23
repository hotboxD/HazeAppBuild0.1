import React, { useState } from "react";
import { View, Text, TextInput, Pressable, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Mail, ArrowRight, Chrome } from "lucide-react-native";
import * as Haptics from "expo-haptics";
import { authClient } from "@/lib/auth/auth-client";
import { useInvalidateSession } from "@/lib/auth/use-session";
import { useGuestStore } from "@/lib/state/guest-store";
import { theme } from "@/lib/theme";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const invalidateSession = useInvalidateSession();

  const hasGoogle = Boolean(process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID);

  const handleGuestMode = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    useGuestStore.getState().setGuest(true);
    router.replace("/(app)" as any);
  };

  const handleSendOTP = async () => {
    const trimmed = email.trim();
    if (!trimmed.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email: trimmed,
        type: "sign-in",
      });
      if (result.error) {
        setError(result.error.message || "Failed to send code. Try again.");
      } else {
        router.push({ pathname: "/verify-otp" as any, params: { email: trimmed } });
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await authClient.signIn.social({ provider: "google", callbackURL: "/" });
      useGuestStore.getState().setGuest(false);
      await invalidateSession();
    } catch {
      setError("Google sign-in failed. Try again.");
    } finally {
      setGoogleLoading(false);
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
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}>
          <View style={{ flex: 1, justifyContent: "flex-end", paddingHorizontal: 28, paddingBottom: 40 }}>

            <View style={{ marginBottom: 52 }}>
              <Text
                style={{
                  color: theme.colors.amber,
                  fontFamily: theme.font.bodyMedium,
                  fontSize: 11,
                  letterSpacing: 3.5,
                  marginBottom: 14,
                }}>
                HAZE
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontFamily: theme.font.displayBold,
                  fontSize: 46,
                  lineHeight: 50,
                }}>
                The strain{"\n"}journal.
              </Text>
              <Text
                style={{
                  color: theme.colors.textMuted,
                  fontFamily: theme.font.displayItalic,
                  fontSize: 17,
                  marginTop: 14,
                  lineHeight: 24,
                }}>
                Rate, review, and discover the flower that defines you.
              </Text>
            </View>

            <View style={{ gap: 12 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: theme.colors.surface,
                  borderRadius: 18,
                  borderWidth: 0.5,
                  borderColor: theme.colors.borderStrong,
                  paddingHorizontal: 18,
                  height: 58,
                }}>
                <Mail size={18} color={theme.colors.textFaint} strokeWidth={1.75} />
                <TextInput
                  testID="email-input"
                  value={email}
                  onChangeText={(t) => { setEmail(t); setError(null); }}
                  placeholder="Your email address"
                  placeholderTextColor={theme.colors.textFaint}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                  returnKeyType="send"
                  onSubmitEditing={handleSendOTP}
                  style={{
                    flex: 1,
                    marginLeft: 12,
                    color: theme.colors.text,
                    fontFamily: theme.font.body,
                    fontSize: 16,
                    height: "100%",
                  }}
                />
              </View>

              {error ? (
                <Text
                  style={{
                    color: "#E8598A",
                    fontFamily: theme.font.body,
                    fontSize: 13,
                    paddingHorizontal: 4,
                  }}>
                  {error}
                </Text>
              ) : null}

              <Pressable
                testID="send-otp-button"
                onPress={handleSendOTP}
                disabled={loading}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 58,
                  borderRadius: 29,
                  backgroundColor: theme.colors.amber,
                  gap: 10,
                  opacity: loading ? 0.7 : 1,
                }}>
                {loading ? (
                  <ActivityIndicator color={theme.colors.bg} />
                ) : (
                  <>
                    <Text
                      style={{
                        color: theme.colors.bg,
                        fontFamily: theme.font.bodyBold,
                        fontSize: 16,
                        letterSpacing: 0.3,
                      }}>
                      Continue with email
                    </Text>
                    <ArrowRight size={18} color={theme.colors.bg} strokeWidth={2.25} />
                  </>
                )}
              </Pressable>

              {hasGoogle ? (
                <>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                      marginVertical: 4,
                    }}>
                    <View style={{ flex: 1, height: 0.5, backgroundColor: theme.colors.border }} />
                    <Text
                      style={{
                        color: theme.colors.textFaint,
                        fontFamily: theme.font.body,
                        fontSize: 12,
                      }}>
                      or
                    </Text>
                    <View style={{ flex: 1, height: 0.5, backgroundColor: theme.colors.border }} />
                  </View>

                  <Pressable
                    testID="google-sign-in"
                    onPress={handleGoogle}
                    disabled={googleLoading}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      height: 56,
                      borderRadius: 28,
                      backgroundColor: theme.colors.surface,
                      borderWidth: 0.5,
                      borderColor: theme.colors.borderStrong,
                      gap: 10,
                      opacity: googleLoading ? 0.7 : 1,
                    }}>
                    {googleLoading ? (
                      <ActivityIndicator color={theme.colors.amber} />
                    ) : (
                      <>
                        <Chrome size={18} color={theme.colors.text} strokeWidth={1.75} />
                        <Text
                          style={{
                            color: theme.colors.text,
                            fontFamily: theme.font.bodyMedium,
                            fontSize: 15,
                          }}>
                          Continue with Google
                        </Text>
                      </>
                    )}
                  </Pressable>
                </>
              ) : null}
            </View>

            <Pressable
              testID="guest-mode-button"
              onPress={handleGuestMode}
              style={{
                height: 50,
                borderRadius: 25,
                borderWidth: 0.5,
                borderColor: theme.colors.border,
                alignItems: "center",
                justifyContent: "center",
                marginTop: 12,
              }}>
              <Text
                style={{
                  color: theme.colors.textMuted,
                  fontFamily: theme.font.bodyMedium,
                  fontSize: 14,
                }}>
                Continue as Guest
              </Text>
            </Pressable>

            <Text
              style={{
                color: theme.colors.textFaint,
                fontFamily: theme.font.body,
                fontSize: 12,
                textAlign: "center",
                marginTop: 16,
                lineHeight: 18,
              }}>
              By continuing you agree to our Terms of Service.{"\n"}
              Must be 21+ to use Haze.
            </Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
