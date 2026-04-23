import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { X, Check } from "lucide-react-native";
import * as Haptics from "expo-haptics";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getStrainById, STRAINS } from "@/lib/data/strains";
import { useJournalStore } from "@/lib/state/journal-store";
import { useSession } from "@/lib/auth/use-session";
import { useGuestStore } from "@/lib/state/guest-store";
import { api } from "@/lib/api/api";
import { theme } from "@/lib/theme";
import { StarRating } from "@/components/StarRating";
import { StrainBadge } from "@/components/StrainBadge";

const MOODS = ["Creative", "Relaxed", "Social", "Sleepy", "Focused", "Giggly", "Euphoric", "Hungry", "Calm"];

export default function LogScreen() {
  const { strainId: preSelected } = useLocalSearchParams<{ strainId: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const isGuest = useGuestStore((s) => s.isGuest);
  const addEntry = useJournalStore((s) => s.addEntry);

  const [strainSearch, setStrainSearch] = useState("");
  const [selectedStrainId, setSelectedStrainId] = useState(preSelected ?? "");
  const [rating, setRating] = useState(4);
  const [note, setNote] = useState("");
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [wouldRepeat, setWouldRepeat] = useState(true);
  const [done, setDone] = useState(false);

  const strain = getStrainById(selectedStrainId);

  const searchResults = strainSearch.trim()
    ? STRAINS.filter((s) => s.name.toLowerCase().includes(strainSearch.toLowerCase())).slice(0, 5)
    : [];

  const toggleMood = (m: string) => {
    Haptics.selectionAsync();
    setSelectedMoods((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  };

  const { mutate: submitLog, isPending } = useMutation({
    mutationFn: async () => {
      if (!strain) throw new Error("Select a strain first.");
      if (!session?.user) throw new Error("Sign in to log a strain.");

      // Post to backend
      await api.post("/api/reviews", {
        strainId: strain.id,
        strainName: strain.name,
        rating,
        text: note.trim() || `Tried ${strain.name}. Rated it ${rating}/5.`,
      });

      // Also save locally
      addEntry({
        strainId: strain.id,
        rating,
        note: note.trim(),
        liked: wouldRepeat,
        wouldRepeat,
        mood: selectedMoods,
      });
    },
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      setDone(true);
      setTimeout(() => router.back(), 900);
    },
  });

  if (done) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.bgElev,
          borderRadius: 24,
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}>
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: "rgba(154,181,138,0.2)",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Check size={34} color={theme.colors.sage} strokeWidth={2.5} />
        </View>
        <Text
          style={{
            color: theme.colors.text,
            fontFamily: theme.font.display,
            fontSize: 26,
          }}>
          Logged.
        </Text>
        <Text
          style={{
            color: theme.colors.textMuted,
            fontFamily: theme.font.displayItalic,
            fontSize: 15,
          }}>
          Added to your journal.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bgElev, borderRadius: 24 }}>
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}>
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 20,
              paddingTop: 20,
              paddingBottom: 16,
              borderBottomWidth: 0.5,
              borderBottomColor: theme.colors.border,
            }}>
            <Text
              style={{
                color: theme.colors.text,
                fontFamily: theme.font.display,
                fontSize: 24,
              }}>
              Log a Strain
            </Text>
            <Pressable onPress={() => router.back()} hitSlop={12}>
              <X size={22} color={theme.colors.textMuted} strokeWidth={1.75} />
            </Pressable>
          </View>

          {/* Guest banner */}
          {(isGuest || !session?.user) ? (
            <Pressable
              onPress={() => router.replace("/sign-in" as any)}
              style={{
                marginHorizontal: 20,
                marginTop: 14,
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderRadius: 14,
                backgroundColor: `${theme.colors.amber}18`,
                borderWidth: 0.5,
                borderColor: theme.colors.amber,
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              }}>
              <Text style={{ flex: 1, color: theme.colors.amber, fontFamily: theme.font.body, fontSize: 13, lineHeight: 18 }}>
                You're browsing as a guest. Sign in to log strains and leave reviews.
              </Text>
              <Text style={{ color: theme.colors.amber, fontFamily: theme.font.bodyBold, fontSize: 12 }}>Sign in</Text>
            </Pressable>
          ) : null}

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 20, gap: 24, paddingBottom: 40 }}>
            {/* Strain picker */}
            <View>
              <Label text="Strain" />
              {strain ? (
                <Pressable
                  onPress={() => { setSelectedStrainId(""); setStrainSearch(""); }}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: theme.colors.surface,
                    borderRadius: 16,
                    borderWidth: 0.5,
                    borderColor: theme.colors.amber,
                    padding: 12,
                    gap: 12,
                  }}>
                  <Image
                    source={{ uri: strain.image }}
                    style={{ width: 52, height: 52, borderRadius: 10 }}
                    contentFit="cover"
                  />
                  <View style={{ flex: 1 }}>
                    <StrainBadge type={strain.type} size="sm" />
                    <Text
                      style={{
                        color: theme.colors.text,
                        fontFamily: theme.font.display,
                        fontSize: 20,
                        marginTop: 2,
                      }}>
                      {strain.name}
                    </Text>
                  </View>
                  <X size={16} color={theme.colors.textFaint} strokeWidth={1.75} />
                </Pressable>
              ) : (
                <View>
                  <TextInput
                    value={strainSearch}
                    onChangeText={setStrainSearch}
                    placeholder="Search strains…"
                    placeholderTextColor={theme.colors.textFaint}
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderRadius: 14,
                      borderWidth: 0.5,
                      borderColor: theme.colors.border,
                      paddingHorizontal: 14,
                      paddingVertical: 12,
                      color: theme.colors.text,
                      fontFamily: theme.font.body,
                      fontSize: 15,
                    }}
                  />
                  {searchResults.length > 0 ? (
                    <View
                      style={{
                        marginTop: 6,
                        backgroundColor: theme.colors.surface,
                        borderRadius: 14,
                        borderWidth: 0.5,
                        borderColor: theme.colors.border,
                        overflow: "hidden",
                      }}>
                      {searchResults.map((s) => (
                        <Pressable
                          key={s.id}
                          onPress={() => {
                            Haptics.selectionAsync();
                            setSelectedStrainId(s.id);
                            setStrainSearch("");
                          }}
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            paddingHorizontal: 14,
                            paddingVertical: 10,
                            gap: 10,
                            borderBottomWidth: 0.5,
                            borderBottomColor: theme.colors.border,
                          }}>
                          <Image
                            source={{ uri: s.image }}
                            style={{ width: 36, height: 36, borderRadius: 8 }}
                            contentFit="cover"
                          />
                          <Text
                            style={{
                              color: theme.colors.text,
                              fontFamily: theme.font.display,
                              fontSize: 16,
                              flex: 1,
                            }}>
                            {s.name}
                          </Text>
                          <StrainBadge type={s.type} size="sm" />
                        </Pressable>
                      ))}
                    </View>
                  ) : null}
                </View>
              )}
            </View>

            {/* Rating */}
            <View>
              <Label text="Your Rating" />
              <View
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: 16,
                  borderWidth: 0.5,
                  borderColor: theme.colors.border,
                  padding: 18,
                  alignItems: "center",
                  gap: 10,
                }}>
                <StarRating value={rating} size={36} onChange={setRating} />
                <Text
                  style={{
                    color: theme.colors.amber,
                    fontFamily: theme.font.display,
                    fontSize: 20,
                  }}>
                  {rating} / 5
                </Text>
              </View>
            </View>

            {/* Note */}
            <View>
              <Label text="Tasting Notes" optional />
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Describe the flavor, effects, occasion…"
                placeholderTextColor={theme.colors.textFaint}
                multiline
                numberOfLines={4}
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: 14,
                  borderWidth: 0.5,
                  borderColor: theme.colors.border,
                  paddingHorizontal: 14,
                  paddingVertical: 12,
                  color: theme.colors.text,
                  fontFamily: theme.font.displayItalic,
                  fontSize: 15,
                  lineHeight: 22,
                  minHeight: 100,
                  textAlignVertical: "top",
                }}
              />
            </View>

            {/* Moods */}
            <View>
              <Label text="Effects Felt" optional />
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {MOODS.map((m) => {
                  const active = selectedMoods.includes(m);
                  return (
                    <Pressable
                      key={m}
                      onPress={() => toggleMood(m)}
                      style={{
                        paddingHorizontal: 14,
                        paddingVertical: 8,
                        borderRadius: 100,
                        backgroundColor: active ? "rgba(212,165,116,0.15)" : theme.colors.surface,
                        borderWidth: 0.5,
                        borderColor: active ? theme.colors.amber : theme.colors.border,
                      }}>
                      <Text
                        style={{
                          color: active ? theme.colors.amber : theme.colors.textMuted,
                          fontFamily: theme.font.bodyMedium,
                          fontSize: 13,
                        }}>
                        {m}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Would repeat */}
            <Pressable
              onPress={() => { Haptics.selectionAsync(); setWouldRepeat((v) => !v); }}
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: theme.colors.surface,
                borderRadius: 14,
                borderWidth: 0.5,
                borderColor: wouldRepeat ? theme.colors.sage : theme.colors.border,
                padding: 16,
                gap: 12,
              }}>
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: wouldRepeat ? theme.colors.sage : "transparent",
                  borderWidth: 1.5,
                  borderColor: wouldRepeat ? theme.colors.sage : theme.colors.borderStrong,
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                {wouldRepeat ? <Check size={13} color={theme.colors.bg} strokeWidth={2.5} /> : null}
              </View>
              <Text
                style={{
                  color: theme.colors.text,
                  fontFamily: theme.font.bodyMedium,
                  fontSize: 14,
                }}>
                Would smoke again
              </Text>
            </Pressable>

            {/* Submit */}
            <Pressable
              testID="submit-log"
              onPress={() => {
                if (isGuest || !session?.user) {
                  router.replace("/sign-in" as any);
                  return;
                }
                submitLog();
              }}
              disabled={isPending || !selectedStrainId}
              style={{
                height: 56,
                borderRadius: 28,
                backgroundColor:
                  !selectedStrainId ? theme.colors.surface : theme.colors.amber,
                alignItems: "center",
                justifyContent: "center",
                opacity: isPending ? 0.7 : 1,
              }}>
              {isPending ? (
                <ActivityIndicator color={theme.colors.bg} />
              ) : (
                <Text
                  style={{
                    color: !selectedStrainId ? theme.colors.textFaint : theme.colors.bg,
                    fontFamily: theme.font.bodyBold,
                    fontSize: 16,
                  }}>
                  {!selectedStrainId ? "Select a strain to log" : (isGuest || !session?.user) ? "Sign in to save" : "Save to Journal"}
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const Label = ({ text, optional }: { text: string; optional?: boolean }) => (
  <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 6 }}>
    <Text
      style={{
        color: theme.colors.textMuted,
        fontFamily: theme.font.bodyMedium,
        fontSize: 10,
        letterSpacing: 2,
      }}>
      {text.toUpperCase()}
    </Text>
    {optional ? (
      <Text
        style={{
          color: theme.colors.textFaint,
          fontFamily: theme.font.body,
          fontSize: 10,
        }}>
        optional
      </Text>
    ) : null}
  </View>
);
