import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Contract {
  id: string;
  title: string;
  status: string;
  date: string;
}

interface ContractsTabProps {
  contracts: Contract[];
}

export default function ContractsTab({ contracts }: ContractsTabProps) {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>Active Contracts</Text>
      {contracts.map((contract) => (
        <View key={contract.id} style={styles.contractItem}>
          <Text style={styles.contractTitle}>{contract.title}</Text>
          <Text style={styles.contractStatus}>{contract.status}</Text>
          <Text style={styles.contractDate}>{contract.date}</Text>
        </View>
      ))}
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
  contractItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  contractTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  contractStatus: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  contractDate: {
    fontSize: 12,
    color: '#999',
  },
});
