import { colors } from '@/constants/theme';
import { Stack } from "expo-router";
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RootLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ 
      flex: 1, 
      paddingTop: insets.top, 
      paddingBottom: insets.bottom,
    }}>
      <View
        style={{
          position : 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: insets.top,
          backgroundColor: colors.primary,
        }}
      />
      <Stack screenOptions={{ headerShown: false }} />
      <View
        style={{
          position : 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: insets.bottom,
          backgroundColor: colors.primary,
        }}
      />
    </View>
  );
}
