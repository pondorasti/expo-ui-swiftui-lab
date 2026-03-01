import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';

export default function CoreFallbackScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SwiftUI Gallery (iOS only)</Text>
      <Text style={styles.description}>
        Run this app on iOS with a development build to use @expo/ui/swift-ui.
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
