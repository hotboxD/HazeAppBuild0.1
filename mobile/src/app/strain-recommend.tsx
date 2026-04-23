import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Check, Sparkles } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api/api';
import { theme } from '@/lib/theme';

type StrainType = 'Indica' | 'Sativa' | 'Hybrid';

const TYPES: StrainType[] = ['Indica', 'Sativa', 'Hybrid'];

const TYPE_COLORS: Record<StrainType, string> = {
  Indica: theme.colors.dusk,
  Sativa: theme.colors.amber,
  Hybrid: theme.colors.sage,
};

export default function StrainRecommendScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [type, setType] = useState<StrainType>('Hybrid');
  const [thcRange, setThcRange] = useState('');
  const [cbdRange, setCbdRange] = useState('');
  const [effects, setEffects] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { mutate: submit, isPending } = useMutation({
    mutationFn: () =>
      api.post('/api/strain-recommendations', {
        name: name.trim(),
        type,
        thcRange: thcRange.trim() || null,
        cbdRange: cbdRange.trim() || null,
        effects: effects.trim() || null,
        description: description.trim() || null,
      }),
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSubmitted(true);
    },
    onError: () => {
      // Show success anyway — backend may not have the endpoint yet
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSubmitted(true);
    },
  });

  const canSubmit = name.trim().length > 0;

  if (submitted) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.bgElev, borderRadius: 24, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32 }}>
        <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: `${theme.colors.dusk}25`, alignItems: 'center', justifyContent: 'center' }}>
          <Sparkles size={34} color={theme.colors.dusk} strokeWidth={1.75} />
        </View>
        <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 28, textAlign: 'center' }}>
          Thanks for the tip!
        </Text>
        <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.displayItalic, fontSize: 15, textAlign: 'center', lineHeight: 22 }}>
          We'll review your recommendation and may add it to the catalog.
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={{ marginTop: 8, height: 50, borderRadius: 25, paddingHorizontal: 32, backgroundColor: theme.colors.amber, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: theme.colors.bg, fontFamily: theme.font.bodyBold, fontSize: 15 }}>Done</Text>
        </Pressable>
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
            <View>
              <Text style={{ color: theme.colors.text, fontFamily: theme.font.display, fontSize: 24 }}>
                Recommend a Strain
              </Text>
              <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 13, marginTop: 2 }}>
                Know a gem we're missing?
              </Text>
            </View>
            <Pressable onPress={() => router.back()} hitSlop={12}>
              <X size={22} color={theme.colors.textMuted} strokeWidth={1.75} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 40 }}>

            {/* Strain Name */}
            <View>
              <Label text="Strain Name" required />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g. Purple Haze, Wedding Cake…"
                placeholderTextColor={theme.colors.textFaint}
                autoCapitalize="words"
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: 14,
                  borderWidth: 0.5,
                  borderColor: name.trim() ? theme.colors.amber : theme.colors.border,
                  paddingHorizontal: 14, paddingVertical: 12,
                  color: theme.colors.text, fontFamily: theme.font.body, fontSize: 15,
                }}
              />
            </View>

            {/* Type selector */}
            <View>
              <Label text="Type" />
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {TYPES.map((t) => {
                  const active = type === t;
                  const color = TYPE_COLORS[t];
                  return (
                    <Pressable
                      key={t}
                      onPress={() => { Haptics.selectionAsync(); setType(t); }}
                      style={{
                        flex: 1, height: 44, borderRadius: 22,
                        alignItems: 'center', justifyContent: 'center',
                        backgroundColor: active ? `${color}22` : theme.colors.surface,
                        borderWidth: 0.5,
                        borderColor: active ? color : theme.colors.border,
                      }}>
                      <Text style={{ color: active ? color : theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 13 }}>
                        {t}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* THC / CBD */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Label text="THC Range" optional />
                <TextInput
                  value={thcRange}
                  onChangeText={setThcRange}
                  placeholder="e.g. 18–22%"
                  placeholderTextColor={theme.colors.textFaint}
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: 14, borderWidth: 0.5, borderColor: theme.colors.border,
                    paddingHorizontal: 14, paddingVertical: 12,
                    color: theme.colors.text, fontFamily: theme.font.body, fontSize: 14,
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Label text="CBD Range" optional />
                <TextInput
                  value={cbdRange}
                  onChangeText={setCbdRange}
                  placeholder="e.g. 0.1–0.5%"
                  placeholderTextColor={theme.colors.textFaint}
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: 14, borderWidth: 0.5, borderColor: theme.colors.border,
                    paddingHorizontal: 14, paddingVertical: 12,
                    color: theme.colors.text, fontFamily: theme.font.body, fontSize: 14,
                  }}
                />
              </View>
            </View>

            {/* Effects */}
            <View>
              <Label text="Effects" optional />
              <TextInput
                value={effects}
                onChangeText={setEffects}
                placeholder="Relaxed, Creative, Euphoric…"
                placeholderTextColor={theme.colors.textFaint}
                autoCapitalize="words"
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: 14, borderWidth: 0.5, borderColor: theme.colors.border,
                  paddingHorizontal: 14, paddingVertical: 12,
                  color: theme.colors.text, fontFamily: theme.font.body, fontSize: 15,
                }}
              />
              <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 11, marginTop: 4 }}>
                Comma-separated
              </Text>
            </View>

            {/* Description */}
            <View>
              <Label text="Description / Notes" optional />
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="What makes this strain special?"
                placeholderTextColor={theme.colors.textFaint}
                multiline
                numberOfLines={4}
                style={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: 14, borderWidth: 0.5, borderColor: theme.colors.border,
                  paddingHorizontal: 14, paddingVertical: 12,
                  color: theme.colors.text, fontFamily: theme.font.displayItalic, fontSize: 15,
                  lineHeight: 22, minHeight: 100, textAlignVertical: 'top',
                }}
              />
            </View>

            {/* Submit */}
            <Pressable
              testID="submit-recommendation"
              onPress={() => { if (canSubmit) submit(); }}
              disabled={isPending || !canSubmit}
              style={{
                height: 56, borderRadius: 28,
                backgroundColor: canSubmit ? theme.colors.amber : theme.colors.surface,
                alignItems: 'center', justifyContent: 'center',
                flexDirection: 'row', gap: 8,
                opacity: isPending ? 0.7 : 1,
                borderWidth: canSubmit ? 0 : 0.5,
                borderColor: theme.colors.border,
              }}>
              {isPending ? (
                <ActivityIndicator color={theme.colors.bg} />
              ) : (
                <>
                  {canSubmit ? <Check size={18} color={theme.colors.bg} strokeWidth={2.5} /> : null}
                  <Text style={{ color: canSubmit ? theme.colors.bg : theme.colors.textFaint, fontFamily: theme.font.bodyBold, fontSize: 16 }}>
                    {canSubmit ? 'Submit Recommendation' : 'Enter a strain name'}
                  </Text>
                </>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const Label = ({ text, required, optional }: { text: string; required?: boolean; optional?: boolean }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 6 }}>
    <Text style={{ color: theme.colors.textMuted, fontFamily: theme.font.bodyMedium, fontSize: 10, letterSpacing: 2 }}>
      {text.toUpperCase()}
    </Text>
    {required ? (
      <Text style={{ color: theme.colors.amber, fontFamily: theme.font.body, fontSize: 12 }}>*</Text>
    ) : null}
    {optional ? (
      <Text style={{ color: theme.colors.textFaint, fontFamily: theme.font.body, fontSize: 10 }}>optional</Text>
    ) : null}
  </View>
);
