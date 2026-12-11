import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, Droplet, Pill } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => (
        <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;
            const isWater = route.name === 'water';

            const activeBg = isWater
              ? theme.colors.blueLight
              : theme.colors.greenLight;
            const activeColor = isWater
              ? theme.colors.bluePrimary
              : theme.colors.greenPrimary;
            const color = isFocused ? activeColor : theme.colors.textSecondary;

            const label =
              route.name === 'index'
                ? 'Início'
                : route.name === 'water'
                ? 'Água'
                : 'Remédios';

            const href =
              route.name === 'index'
                ? '/'
                : route.name === 'water'
                ? '/water'
                : '/medicines';

            const Icon =
              route.name === 'index'
                ? Home
                : route.name === 'water'
                ? Droplet
                : Pill;

            return (
              <TouchableOpacity
                key={route.key}
                style={[styles.tabItem, isFocused && { backgroundColor: activeBg }]}
                onPress={() => router.navigate(href)}
                accessibilityRole="tab"
                accessibilityLabel={label}
                accessibilityState={{ selected: isFocused }}
              >
                <Icon size={20} color={color} />
                <Text style={[styles.tabLabel, { color }]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="water" />
      <Tabs.Screen name="medicines" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 10,
    paddingHorizontal: 16,
    gap: 10,
  },
  tabItem: {
    flex: 1,
    minHeight: 54,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});
