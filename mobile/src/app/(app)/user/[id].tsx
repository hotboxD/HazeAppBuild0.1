import React from "react";
import { View, Text, ScrollView, Pressable, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, UserPlus, UserCheck } from "lucide-react-native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import * as Haptics from "expo-haptics";
import { api } from "@/lib/api/api";
import { useSession } from "@/lib/auth/use-session";
import { getUserById } from "@/lib/data/users";
import { getStrainById } from "@/lib/data/strains";
import { theme } from "@/lib/theme";
import { StarRating } from "@/components/StarRating";
import { StrainBadge } from "@/components/StrainBadge";

type DBReview = {
  id: string;
  strainId: string;
  strainName: string;
  rating: number;
  text: string;
  createdAt: string;
  user: { id: string; name: string; image: string | null; handle: string | null };
};

type FollowCounts = { followers: number; following: number };

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const isMe = session?.user?.id === id;

  // Try mock user first (for community profiles), then fall back to DB
  const mockUser = getUserById(id ?? "");

  const { data: followStatus } = useQuery({
    queryKey: ["follow-check", id],
    queryFn: () => api.get<{ following: boolean }>(`/api/follows/check/${id}`),
    enabled: !!session && !isMe,
  });

  const { data: counts } = useQuery<FollowCounts>({
    queryKey: ["follow-counts", id],
    queryFn: () => api.get<FollowCounts>(`/api/follows/counts/${id}`),
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ["user-reviews", id],
    queryFn: () => api.get<DBReview[]>(`/api/reviews/user/${id}`),
  });

  const { mutate: toggleFollow, isPending: followPending } = useMutation({
    mutationFn: async () => {
      if (followStatus?.following) {
        await api.delete(`/api/follows/${id}`);
      } else {
        await api.post("/api/follows", { followingId: id });
      }
    },
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      queryClient.invalidateQueries({ queryKey: ["follow-check", id] });
      queryClient.invalidateQueries({ queryKey: ["follow-counts", id] });
    },
  });

  const user = mockUser;
  const isFollowing = followStatus?.following ?? false;

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bg, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.body }}>User not found.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={{ height: 180 }}>
          <View
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: "#2A1F0F",
            }}
          />
          <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
            <Pressable
              onPress={() => router.back()}
              style={{
                marginLeft: 20,
                marginTop: 8,
                width: 40, height: 40, borderRadius: 20,
                backgroundColor: "rgba(0,0,0,0.35)",
                alignItems: "center", justifyContent: "center",
                borderWidth: 0.5, borderColor: theme.colors.border,
              }}>
              <ChevronLeft size={22} color={theme.colors.cream} />
            </Pressable>
          </SafeAreaView>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: -48 }}>
          <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
            <Image
              source={{ uri: user.avatar }}
              style={{
                width: 84, height: 84, borderRadius: 42,
                borderWidth: 3, borderColor: theme.colors.bg,
              }}
            />
            {!isMe && session ? (
              <Pressable
                onPress={() => toggleFollow()}
                disabled={followPending}
                style={{
                  flexDirection: "row", alignItems: "center",
                  gap: 7, paddingHorizontal: 18, paddingVertical: 10,
                  borderRadius: 100,
                  backgroundColor: isFollowing ? theme.colors.surface : theme.colors.amber,
                  borderWidth: isFollowing ? 0.5 : 0,
                  borderColor: theme.colors.border,
                }}>
                {followPending ? (
                  <ActivityIndicator size="small" color={isFollowing ? theme.colors.text : theme.colors.bg} />
                ) : isFollowing ? (
                  <>
                    <UserCheck size={15} color={theme.colors.text} strokeWidth={2} />
                    <Text style={{ color: theme.colors.text, fontFamily: theme.font.bodyMedium, fontSize: 13 }}>
                      Following
                    </Text>
                  </>
                ) : (
                  <>
                    <UserPlus size={15} color={theme.colors.bg} strokeWidth={2} />
                    <Text style={{ color: theme.colors.bg, fontFamily: theme.font.bodyBold, fontSize: 13 }}>
                      Follow
                    </Text>
                  </>
                )}
              </Pressable>
            ) : null}
          </View>

          <Text
            style={{
              color: theme.colors.text, fontFamily: theme.font.display,
              fontSize: 28, marginTop: 14,
            }}>
            {user.name}
          </Text>
          <Text
            style={{
              color: theme.colors.textMuted, fontFamily: theme.font.body,
              fontSize: 14, marginTop: 2,
            }}>
            @{user.handle}
          </Text>
          {user.bio ? (
            <Text
              style={{
                color: theme.colors.cream, fontFamily: theme.font.displayItalic,
                fontSize: 15, marginTop: 10, lineHeight: 22,
              }}>
              {user.bio}
            </Text>
          ) : null}

          {/* Stats */}
          <View
            style={{
              flexDirection: "row",
              marginTop: 20,
              backgroundColor: theme.colors.surface,
              borderRadius: 20,
              borderWidth: 0.5,
              borderColor: theme.colors.border,
              paddingVertical: 16,
            }}>
            <StatBlock label="LOGS" value={String(user.logCount)} />
            <View style={{ width: 1, backgroundColor: theme.colors.border }} />
            <StatBlock label="FOLLOWERS" value={counts ? String(counts.followers + user.followers) : String(user.followers)} />
            <View style={{ width: 1, backgroundColor: theme.colors.border }} />
            <StatBlock label="FOLLOWING" value={counts ? String(counts.following + user.following) : String(user.following)} />
          </View>
        </View>

        {/* Reviews */}
        <Text
          style={{
            color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium,
            fontSize: 10, letterSpacing: 2,
            marginTop: 28, marginBottom: 12, marginLeft: 20,
          }}>
          {reviews.length > 0 ? `REVIEWS · ${reviews.length}` : "REVIEWS"}
        </Text>

        {reviewsLoading ? (
          <ActivityIndicator color={theme.colors.amber} style={{ marginTop: 20 }} />
        ) : reviews.length === 0 ? (
          <Text
            style={{
              color: theme.colors.textFaint, fontFamily: theme.font.displayItalic,
              fontSize: 15, marginLeft: 20,
            }}>
            No reviews yet.
          </Text>
        ) : (
          <View style={{ paddingHorizontal: 20, gap: 12 }}>
            {reviews.map((r) => {
              const strain = getStrainById(r.strainId);
              return (
                <Pressable
                  key={r.id}
                  onPress={() => router.push(`/strain/${r.strainId}` as any)}
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: 20,
                    borderWidth: 0.5,
                    borderColor: theme.colors.border,
                    overflow: "hidden",
                  }}>
                  <View style={{ flexDirection: "row", padding: 14, gap: 12 }}>
                    {strain ? (
                      <Image
                        source={{ uri: strain.image }}
                        style={{ width: 56, height: 56, borderRadius: 10 }}
                        contentFit="cover"
                      />
                    ) : null}
                    <View style={{ flex: 1 }}>
                      {strain ? <StrainBadge type={strain.type} size="sm" /> : null}
                      <Text
                        style={{
                          color: theme.colors.text, fontFamily: theme.font.display,
                          fontSize: 18, marginTop: 2,
                        }}>
                        {r.strainName}
                      </Text>
                      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4, gap: 8 }}>
                        <StarRating value={r.rating} size={12} />
                        <Text
                          style={{
                            color: theme.colors.textFaint,
                            fontFamily: theme.font.body, fontSize: 11,
                          }}>
                          {formatDistanceToNow(new Date(r.createdAt), { addSuffix: true })}
                        </Text>
                      </View>
                    </View>
                  </View>
                  {r.text ? (
                    <Text
                      style={{
                        color: theme.colors.cream, fontFamily: theme.font.displayItalic,
                        fontSize: 14, lineHeight: 20,
                        paddingHorizontal: 14, paddingBottom: 14,
                      }}
                      numberOfLines={3}>
                      &ldquo;{r.text}&rdquo;
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const StatBlock = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flex: 1, alignItems: "center" }}>
    <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 22 }}>
      {value}
    </Text>
    <Text
      style={{
        color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium,
        fontSize: 9, letterSpacing: 1.5, marginTop: 3,
      }}>
      {label}
    </Text>
  </View>
);
