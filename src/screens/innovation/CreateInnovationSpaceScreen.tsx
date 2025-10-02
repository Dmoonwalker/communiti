import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

interface Props {
  navigation: any;
}

export default function CreateInnovationSpaceScreen({ navigation }: Props) {
  const [title, setTitle] = useState('');
  const [pitch, setPitch] = useState('');
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [impact, setImpact] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Please provide a space name');
      return;
    }

    // Simulate creation with dummy data
    setSubmitting(true);
    
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert('Success', 'Space created successfully', [
        { text: 'Open Space', onPress: () => navigation.navigate('InnovationProject', { spaceId: 'new-space-' + Date.now() }) },
      ]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Innovation Space</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Space Name</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            placeholder="e.g., AI-Powered Sustainable Agriculture"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Pitch (optional)</Text>
          <TextInput
            value={pitch}
            onChangeText={setPitch}
            style={[styles.input, styles.multiline]}
            placeholder="Short one-liner about the space"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Problem (optional)</Text>
          <TextInput
            value={problem}
            onChangeText={setProblem}
            style={[styles.input, styles.multiline]}
            placeholder="What problem are you solving?"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Solution (optional)</Text>
          <TextInput
            value={solution}
            onChangeText={setSolution}
            style={[styles.input, styles.multiline]}
            placeholder="How will you solve it? Key ideas and approach."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Impact (optional)</Text>
          <TextInput
            value={impact}
            onChangeText={setImpact}
            style={[styles.input, styles.multiline]}
            placeholder="Expected outcomes and impact."
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity style={[styles.submitButton, submitting && styles.submitDisabled]} onPress={handleCreate} disabled={submitting}>
          <Icon name="add" size={18} color="#fff" />
          <Text style={styles.submitText}>{submitting ? 'Creating...' : 'Create Space'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    fontSize: 14,
    color: '#333',
  },
  multiline: {
    minHeight: 80,
  },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#1890FF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  submitDisabled: {
    backgroundColor: '#A0C8F7',
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
});


