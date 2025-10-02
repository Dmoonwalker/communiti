import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Project {
  pitch: string;
  problem: string;
  solution: string;
  impact: string;
}

interface OverviewTabProps {
  project: Project;
}

export default function OverviewTab({ project }: OverviewTabProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.tabContent}>
        <View style={styles.pitchSection}>
          <Text style={styles.sectionTitle}>Pitch</Text>
          <Text style={styles.pitchText}>{project.pitch}</Text>
        </View>

        <View style={styles.infoCards}>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardTitle}>Problem</Text>
            <Text style={styles.infoCardText}>{project.problem}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardTitle}>Solution</Text>
            <Text style={styles.infoCardText}>{project.solution}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardTitle}>Impact</Text>
            <Text style={styles.infoCardText}>{project.impact}</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  tabContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  pitchSection: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  pitchText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  infoCards: {
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34B233',
    marginBottom: 8,
  },
  infoCardText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});
