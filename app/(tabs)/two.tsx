import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';

export default function AdvancedFallbackScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Use an iOS Dev Build</Text>
      <Text style={styles.description}>
        This tab includes SwiftUI-only beta components from @expo/ui and is disabled on Android and web.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
});
