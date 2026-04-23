import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, ActivityIndicator, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Lock, Camera } from 'lucide-react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api';
import { theme } from '@/lib/theme';

type UserProfile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  bio: string | null;
  handle: string | null;
  firstName: string | null;
  lastName: string | null;
  phoneNumber: string | null;
};

const InputField = ({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  maxLength,
  keyboardType,
  autoCapitalize,
  private: isPrivate,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  multiline?: boolean;
  maxLength?: number;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words';
  private?: boolean;
}) => (
  <View style={{ marginBottom: 18 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 7, gap: 5 }}>
      {isPrivate ? <Lock size={11} color={theme.colors.textFaint} strokeWidth={2} /> : null}
      <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 1.5 }}>
        {label.toUpperCase()}
      </Text>
      {isPrivate ? (
        <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 10, marginLeft: 2 }}>
          · Not shown to other users
        </Text>
      ) : null}
    </View>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={theme.colors.textFaint}
      multiline={multiline}
      maxLength={maxLength}
      keyboardType={keyboardType ?? 'default'}
      autoCapitalize={autoCapitalize ?? 'sentences'}
      autoCorrect={false}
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
        minHeight: multiline ? 90 : undefined,
        textAlignVertical: multiline ? 'top' : 'auto',
        lineHeight: multiline ? 22 : undefined,
      }}
    />
    {multiline && maxLength ? (
      <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 11, textAlign: 'right', marginTop: 4 }}>
        {value.length}/{maxLength}
      </Text>
    ) : null}
  </View>
);

export default function EditProfileScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ['user-me'],
    queryFn: () => api.get<UserProfile>('/api/users/me'),
  });

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [bio, setBio] = useState('');
  const [handle, setHandle] = useState('');
  const [image, setImage] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName ?? '');
      setLastName(profile.lastName ?? '');
      setBio(profile.bio ?? '');
      setHandle(profile.handle ?? '');
      setImage(profile.image ?? '');
      setEmail(profile.email ?? '');
      setPhoneNumber(profile.phoneNumber ?? '');
    }
  }, [profile]);

  const { mutate: saveProfile, isPending } = useMutation({
    mutationFn: () =>
      api.put('/api/users/me', {
        firstName: firstName || null,
        lastName: lastName || null,
        bio: bio || null,
        handle: handle || null,
        image: image || null,
        email,
        phoneNumber: phoneNumber || null,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-me'] });
      queryClient.invalidateQueries({ queryKey: ['session'] });
      router.back();
    },
    onError: (err: Error) => Alert.alert('Error', err.message),
  });

  const avatarUri = image || `https://ui-avatars.com/api/?name=${encodeURIComponent((firstName + ' ' + lastName).trim() || 'U')}&background=1A1C14&color=D4A574&size=200`;

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bgElev, borderRadius: 24, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.colors.amber} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bgElev, borderRadius: 24 }}>
      <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          {/* Header */}
          <View style={{
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
            paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16,
            borderBottomWidth: 0.5, borderBottomColor: theme.colors.border,
          }}>
            <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 24 }}>
              Edit Profile
            </Text>
            <Pressable onPress={() => router.back()} hitSlop={12}>
              <X size={22} color={theme.colors.textMuted} strokeWidth={1.75} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>

            {/* Avatar preview */}
            <View style={{ alignItems: 'center', marginBottom: 24 }}>
              <View style={{ position: 'relative' }}>
                <Image
                  source={{ uri: avatarUri }}
                  style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: theme.colors.border }}
                />
                <View style={{
                  position: 'absolute', bottom: 0, right: 0,
                  width: 26, height: 26, borderRadius: 13,
                  backgroundColor: theme.colors.amber,
                  alignItems: 'center', justifyContent: 'center',
                  borderWidth: 2, borderColor: theme.colors.bgElev,
                }}>
                  <Camera size={13} color={theme.colors.bg} strokeWidth={2} />
                </View>
              </View>
              <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 12, marginTop: 8 }}>
                Paste an image URL below
              </Text>
            </View>

            <InputField
              label="Profile Picture URL"
              value={image}
              onChangeText={setImage}
              placeholder="https://..."
              autoCapitalize="none"
            />

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <InputField
                  label="First Name"
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholder="Jane"
                  autoCapitalize="words"
                />
              </View>
              <View style={{ flex: 1 }}>
                <InputField
                  label="Last Name"
                  value={lastName}
                  onChangeText={setLastName}
                  placeholder="Doe"
                  autoCapitalize="words"
                />
              </View>
            </View>

            <InputField
              label="Handle"
              value={handle}
              onChangeText={setHandle}
              placeholder="@yourhandle"
              autoCapitalize="none"
            />

            <InputField
              label="Bio"
              value={bio}
              onChangeText={setBio}
              placeholder="Tell others about your palate…"
              multiline
              maxLength={300}
            />

            {/* Private fields */}
            <View style={{ marginTop: 4, marginBottom: 10 }}>
              <View style={{ height: 0.5, backgroundColor: theme.colors.border, marginBottom: 18 }} />
            </View>

            <InputField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              private
            />

            <InputField
              label="Phone Number"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="+1 (555) 000-0000"
              keyboardType="phone-pad"
              private
            />

            {/* Save button */}
            <Pressable
              testID="save-profile-button"
              onPress={() => saveProfile()}
              disabled={isPending}
              style={{
                height: 56, borderRadius: 28,
                backgroundColor: theme.colors.amber,
                alignItems: 'center', justifyContent: 'center',
                marginTop: 8,
                opacity: isPending ? 0.7 : 1,
              }}>
              {isPending ? (
                <ActivityIndicator color={theme.colors.bg} />
              ) : (
                <Text style={{ color: theme.colors.bg, fontFamily: theme.font.bodyBold, fontSize: 16 }}>
                  Save Changes
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
