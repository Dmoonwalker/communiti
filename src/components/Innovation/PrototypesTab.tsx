import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';

const { width } = Dimensions.get('window');

interface Prototype {
  id: string;
  title: string;
  image: string;
  pitch: string;
  status: string;
}

interface PrototypesTabProps {
  prototypes: Prototype[];
  navigation?: any;
  enableAdd?: boolean;
  onAddPress?: () => void;
}

export default function PrototypesTab({ prototypes, navigation, enableAdd = false, onAddPress }: PrototypesTabProps) {
  const handlePrototypePress = (prototype: Prototype) => {
    if (navigation) {
      navigation.navigate('PrototypeDetail', { prototypeId: prototype.id });
    }
  };

  return (
    <View style={styles.tabContent}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Prototypes</Text>
        {enableAdd && (
          <TouchableOpacity style={styles.addButton} onPress={onAddPress}>
            <Text style={styles.addButtonText}>+ Add Prototype</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.prototypesGrid}>
        {prototypes.map((prototype) => (
          <TouchableOpacity 
            key={prototype.id} 
            style={styles.prototypeCard}
            onPress={() => handlePrototypePress(prototype)}
            activeOpacity={0.8}
          >
            <View style={styles.prototypeImage}>
              <Text style={styles.prototypeEmoji}>{prototype.image}</Text>
            </View>
            <Text style={styles.prototypeTitle}>{prototype.title}</Text>
            <Text style={styles.prototypePitch}>{prototype.pitch}</Text>
            <View style={styles.prototypeStatus}>
              <Text style={styles.prototypeStatusText}>{prototype.status}</Text>
            </View>
          </TouchableOpacity>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#F9F0FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  addButtonText: {
    color: '#722ED1',
    fontWeight: '600',
  },
  prototypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  prototypeCard: {
    backgroundColor: '#fff',
    width: (width - 48) / 2,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  prototypeImage: {
    height: 80,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  prototypeEmoji: {
    fontSize: 40,
  },
  prototypeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  prototypePitch: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  prototypeStatus: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  prototypeStatusText: {
    fontSize: 10,
    color: '#34B233',
    fontWeight: '500',
  },
});
