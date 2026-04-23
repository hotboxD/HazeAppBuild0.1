import React, { useMemo } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { LogOut, ChevronRight, Settings, LogIn } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import { useSession, useInvalidateSession } from "@/lib/auth/use-session";
import { authClient } from "@/lib/auth/auth-client";
import { useGuestStore } from "@/lib/state/guest-store";
import { useJournalStore } from "@/lib/state/journal-store";
import { getStrainById, StrainType } from "@/lib/data/strains";
import { MOCK_USERS } from "@/lib/data/users";
import { api } from "@/lib/api/api";
import { theme } from "@/lib/theme";
import { StarRating } from "@/components/StarRating";

type DBUser = { id: string; name: string; image: string | null; handle: string | null };

export default function ProfileScreen() {
  const router = useRouter();
  const { data: session } = useSession();
  const invalidateSession = useInvalidateSession();
  const entries = useJournalStore((s) => s.entries);
  const watchlist = useJournalStore((s) => s.watchlist);

  const { data: following = [] } = useQuery({
    queryKey: ["following-list"],
    queryFn: () => api.get<DBUser[]>("/api/follows/following"),
    enabled: !!session?.user,
  });

  const stats = useMemo(() => {
    const total = entries.length;
    const avgRating = total === 0 ? 0 : entries.reduce((sum, e) => sum + e.rating, 0) / total;
    const typeCount: Record<StrainType, number> = { Indica: 0, Sativa: 0, Hybrid: 0 };
    entries.forEach((e) => {
      const s = getStrainById(e.strainId);
      if (s) typeCount[s.type]++;
    });
    return { total, avgRating, typeCount };
  }, [entries]);

  const recent = entries.slice(0, 4);

  const dominantType = useMemo(() => {
    const e = Object.entries(stats.typeCount) as Array<[StrainType, number]>;
    e.sort((a, b) => b[1] - a[1]);
    return e[0][1] > 0 ? e[0][0] : null;
  }, [stats]);

  const isGuest = useGuestStore((s) => s.isGuest);
  const setGuest = useGuestStore((s) => s.setGuest);

  const handleSignOut = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await authClient.signOut();
    await invalidateSession();
  };

  const handleSignIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setGuest(false);
    router.replace("/sign-in" as any);
  };

  const user = session?.user;
  const avatar =
    user?.image ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name ?? "U")}&background=1A1C14&color=D4A574&size=200`;

  const followingIds = new Set(following.map((u) => u.id));
  const suggestions = MOCK_USERS.filter((u) => !followingIds.has(u.id)).slice(0, 5);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={{ height: 220 }}>
          <LinearGradient
            colors={["#3D2E1F", "#1A1D14", theme.colors.bg]}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
          />
          <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", alignItems: "center", paddingRight: 20, paddingTop: 8, gap: 10 }}>
              {!isGuest ? (
                <Pressable
                  onPress={() => router.push("/profile/edit" as any)}
                  style={{
                    width: 36, height: 36, borderRadius: 18,
                    backgroundColor: "rgba(0,0,0,0.35)",
                    alignItems: "center", justifyContent: "center",
                    borderWidth: 0.5, borderColor: theme.colors.border,
                  }}>
                  <Settings size={16} color={theme.colors.cream} strokeWidth={1.75} />
                </Pressable>
              ) : null}
              {isGuest ? (
                <Pressable
                  onPress={handleSignIn}
                  style={{
                    flexDirection: "row", alignItems: "center", gap: 6,
                    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 100,
                    backgroundColor: theme.colors.amber,
                    borderWidth: 0,
                  }}>
                  <LogIn size={14} color={theme.colors.bg} strokeWidth={1.75} />
                  <Text style={{ color: theme.colors.bg, fontFamily: theme.font.bodyBold, fontSize: 12 }}>
                    Sign in
                  </Text>
                </Pressable>
              ) : (
                <Pressable
                  onPress={handleSignOut}
                  style={{
                    flexDirection: "row", alignItems: "center", gap: 6,
                    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 100,
                    backgroundColor: "rgba(0,0,0,0.35)",
                    borderWidth: 0.5, borderColor: theme.colors.border,
                  }}>
                  <LogOut size={14} color={theme.colors.cream} strokeWidth={1.75} />
                  <Text style={{ color: theme.colors.cream, fontFamily: theme.font.bodyMedium, fontSize: 12 }}>
                    Sign out
                  </Text>
                </Pressable>
              )}
            </View>
          </SafeAreaView>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: -50 }}>
          <Image
            source={{ uri: avatar }}
            style={{ width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: theme.colors.bg }}
          />
          <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 28, marginTop: 14 }}>
            {user?.name ?? "You"}
          </Text>
          <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.body, fontSize: 14, marginTop: 2 }}>
            {user?.email}
          </Text>
          <Text
            style={{
              color: dominantType ? theme.colors.amber : theme.colors.textMuted,
              fontFamily: theme.font.displayItalic, fontSize: 14, marginTop: 8,
            }}>
            {dominantType ? `A ${dominantType.toLowerCase()} kind of year.` : "Just getting started."}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row", marginHorizontal: 20, marginTop: 20,
            backgroundColor: theme.colors.surface, borderRadius: 24,
            borderWidth: 0.5, borderColor: theme.colors.border, paddingVertical: 18,
          }}>
          <StatBlock label="LOGS" value={stats.total.toString()} />
          <View style={{ width: 1, backgroundColor: theme.colors.border }} />
          <StatBlock label="AVG" value={stats.avgRating > 0 ? stats.avgRating.toFixed(1) : "—"} />
          <View style={{ width: 1, backgroundColor: theme.colors.border }} />
          <StatBlock label="WANT" value={watchlist.length.toString()} />
          <View style={{ width: 1, backgroundColor: theme.colors.border }} />
          <StatBlock label="FOLLOWING" value={following.length.toString()} />
        </View>

        {stats.total > 0 ? (
          <View
            style={{
              marginHorizontal: 20, marginTop: 14,
              backgroundColor: theme.colors.surface, borderRadius: 24,
              borderWidth: 0.5, borderColor: theme.colors.border, padding: 20,
            }}>
            <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2, marginBottom: 14 }}>
              BREAKDOWN
            </Text>
            {(["Indica", "Sativa", "Hybrid"] as StrainType[]).map((t) => {
              const count = stats.typeCount[t];
              const pct = stats.total > 0 ? (count / stats.total) * 100 : 0;
              const color = t === "Indica" ? theme.colors.dusk : t === "Sativa" ? theme.colors.amber : theme.colors.sage;
              return (
                <View key={t} style={{ marginBottom: 12 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 5 }}>
                    <Text style={{ color: theme.colors.text, fontFamily: theme.font.bodyMedium, fontSize: 13 }}>{t}</Text>
                    <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.body, fontSize: 12 }}>{count}</Text>
                  </View>
                  <View style={{ height: 4, backgroundColor: theme.colors.bgElev, borderRadius: 2, overflow: "hidden" }}>
                    <View style={{ width: `${pct}%`, height: "100%", backgroundColor: color, borderRadius: 2 }} />
                  </View>
                </View>
              );
            })}
          </View>
        ) : null}

        {following.length > 0 ? (
          <>
            <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2, marginTop: 28, marginBottom: 12, marginLeft: 20 }}>
              FOLLOWING · {following.length}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}>
              {following.map((u) => (
                <Pressable key={u.id} onPress={() => router.push(`/user/${u.id}` as any)} style={{ alignItems: "center", gap: 6 }}>
                  <Image
                    source={{ uri: u.image ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=1A1C14&color=D4A574&size=200` }}
                    style={{ width: 52, height: 52, borderRadius: 26 }}
                  />
                  <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.body, fontSize: 11 }} numberOfLines={1}>
                    {u.name?.split(" ")[0]}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}

        <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2, marginTop: 28, marginBottom: 12, marginLeft: 20 }}>
          PEOPLE TO FOLLOW
        </Text>
        <View style={{ paddingHorizontal: 20, gap: 10 }}>
          {suggestions.map((u) => (
            <Pressable
              key={u.id}
              onPress={() => router.push(`/user/${u.id}` as any)}
              style={{
                flexDirection: "row", alignItems: "center",
                backgroundColor: theme.colors.surface, borderRadius: 18,
                borderWidth: 0.5, borderColor: theme.colors.border,
                padding: 12, gap: 12,
              }}>
              <Image source={{ uri: u.avatar }} style={{ width: 44, height: 44, borderRadius: 22 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.colors.text, fontFamily: theme.font.bodyMedium, fontSize: 14 }}>{u.name}</Text>
                <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 12, marginTop: 1 }}>
                  @{u.handle} · {u.logCount} logs
                </Text>
              </View>
              <ChevronRight size={16} color={theme.colors.textFaint} strokeWidth={1.75} />
            </Pressable>
          ))}
        </View>

        {recent.length > 0 ? (
          <>
            <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2, marginTop: 28, marginBottom: 12, marginLeft: 20 }}>
              RECENT LOGS
            </Text>
            <View style={{ paddingHorizontal: 20, gap: 10 }}>
              {recent.map((e) => {
                const strain = getStrainById(e.strainId);
                if (!strain) return null;
                return (
                  <Pressable
                    key={e.id}
                    onPress={() => router.push(`/strain/${strain.id}` as any)}
                    style={{
                      flexDirection: "row", alignItems: "center", backgroundColor: theme.colors.surface,
                      borderRadius: 18, borderWidth: 0.5, borderColor: theme.colors.border, padding: 12, gap: 12,
                    }}>
                    <Image source={{ uri: strain.image }} style={{ width: 48, height: 48, borderRadius: 10 }} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 16 }}>{strain.name}</Text>
                      <View style={{ marginTop: 3 }}><StarRating value={e.rating} size={11} /></View>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const StatBlock = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flex: 1, alignItems: "center" }}>
    <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 22 }}>{value}</Text>
    <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 9, letterSpacing: 1.5, marginTop: 3 }}>{label}</Text>
  </View>
);
