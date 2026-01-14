import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  useColorScheme,
  StyleSheet,
} from 'react-native';

function App() {
  // useColorScheme - it is a React hook, provides and subscribes to color scheme updates from the "Appearance Module"
  // The Appearance module exposes information about the user's appearance preferences, such as their preferred color scheme (light or dark).
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={isDarkMode ? styles.dark : styles.light}>
          Hello World!
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dark: {
    color: 'white',
  },
  light: {
    color: 'black',
  },
});

export default App;
