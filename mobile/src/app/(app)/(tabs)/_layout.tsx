import React from 'react';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Home, Compass, Newspaper, BookMarked, User } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { theme } from '@/lib/theme';

type IconProps = { color: string; focused: boolean };

const TabIcon = (Icon: React.ComponentType<{ size: number; color: string; strokeWidth: number }>) =>
  function TabIconInner({ color, focused }: IconProps) {
    return <Icon size={22} color={color} strokeWidth={focused ? 2.25 : 1.75} />;
  };

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.amber,
        tabBarInactiveTintColor: theme.colors.textFaint,
        tabBarLabelStyle: {
          fontFamily: theme.font.bodyMedium,
          fontSize: 10,
          letterSpacing: 0.6,
          textTransform: 'uppercase',
          marginTop: 2,
        },
        tabBarStyle: {
          position: 'absolute',
          borderTopWidth: 0.5,
          borderTopColor: theme.colors.border,
          backgroundColor: 'transparent',
          elevation: 0,
          height: 86,
          paddingTop: 10,
        },
        tabBarBackground: () => (
          <View style={{ flex: 1, backgroundColor: 'rgba(11,13,8,0.85)' }}>
            <BlurView
              intensity={40}
              tint="dark"
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            />
          </View>
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Feed',
          tabBarIcon: TabIcon(Home),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarIcon: TabIcon(Compass),
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: 'News',
          tabBarIcon: TabIcon(Newspaper),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Journal',
          tabBarIcon: TabIcon(BookMarked),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: TabIcon(User),
        }}
      />
    </Tabs>
  );
}
