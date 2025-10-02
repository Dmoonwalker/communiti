import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface LedgerItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  avatarText: string;
}

interface LedgerTabProps {
  ledgerItems: LedgerItem[];
}

export default function LedgerTab({ ledgerItems }: LedgerTabProps) {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>Contribution Timeline</Text>
      <View style={styles.timeline}>
        {ledgerItems.map((item) => (
          <View key={item.id} style={styles.timelineItem}>
            <View style={styles.timelineAvatar}>
              <Text style={styles.timelineAvatarText}>{item.avatarText}</Text>
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitle}>{item.title}</Text>
              <Text style={styles.timelineSubtitle}>{item.subtitle}</Text>
              <Text style={styles.timelineTime}>{item.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  timeline: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timelineAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  timelineAvatarText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  timelineSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  timelineTime: {
    fontSize: 12,
    color: '#999',
  },
});
