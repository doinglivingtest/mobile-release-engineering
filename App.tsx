import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {releaseInfo} from './src/config/release';

function App(): React.JSX.Element {
  const [healthStatus, setHealthStatus] = useState('UNKNOWN');

  const runHealthCheck = () => {
    setHealthStatus('HEALTHY');
  };

  return (
    <SafeAreaView style={styles.container} testID="home-screen">
      <View style={styles.content}>
        <Text style={styles.title}>Mobile Release Engineering Lab</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Version</Text>
          <Text style={styles.value} testID="release-version">
            {releaseInfo.version}
          </Text>

          <Text style={styles.label}>Build</Text>
          <Text style={styles.value} testID="release-build">
            {releaseInfo.buildNumber}
          </Text>

          <Text style={styles.label}>Environment</Text>
          <Text style={styles.value} testID="release-environment">
            {releaseInfo.environment}
          </Text>

          <Text style={styles.label}>Health Status</Text>
          <Text style={styles.value} testID="health-status">
            {healthStatus}
          </Text>
        </View>

        <TouchableOpacity
          testID="health-check-button"
          style={styles.button}
          onPress={runHealthCheck}>
          <Text style={styles.buttonText}>Run Health Check</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 32,
  },

  card: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    marginTop: 12,
  },

  value: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 4,
  },

  button: {
    backgroundColor: '#111',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;