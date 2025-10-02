import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useInnovationSpaces } from '../../hooks/useInnovationSpaces';

interface AddPrototypeScreenProps {
  navigation: any;
  route: any;
}

export default function AddPrototypeScreen({ navigation, route }: AddPrototypeScreenProps) {
  const viewModel = useInnovationSpaces();
  const spaceId = route?.params?.spaceId || '1';
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [stage, setStage] = useState<'idea' | 'prototype' | 'mvp' | 'launched'>('prototype');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a prototype title');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a prototype description');
      return;
    }

    setIsSubmitting(true);
    
    const success = await viewModel.createPrototype(spaceId, {
      title: title.trim(),
      pitch: description.trim(),
      status: stage === 'idea' ? 'Planning' : 
              stage === 'prototype' ? 'Testing' : 
              stage === 'mvp' ? 'Development' : 'Launched'
    });

    setIsSubmitting(false);

    if (success) {
      Alert.alert('Success', 'Prototype added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      Alert.alert('Error', viewModel.error || 'Failed to add prototype');
    }
  };

  const getStageIcon = (stageType: string) => {
    switch (stageType) {
      case 'idea': return 'bulb';
      case 'prototype': return 'construct';
      case 'mvp': return 'rocket';
      case 'launched': return 'checkmark-circle';
      default: return 'help-circle';
    }
  };

  const getStageColor = (stageType: string) => {
    switch (stageType) {
      case 'idea': return '#FF8C00';
      case 'prototype': return '#1890FF';
      case 'mvp': return '#34B233';
      case 'launched': return '#722ED1';
      default: return '#666';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Prototype</Text>
        <TouchableOpacity 
          onPress={handleSubmit} 
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Adding...' : 'Add'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Prototype Title</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter your prototype name"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Development Stage</Text>
          <View style={styles.stageSelector}>
            {(['idea', 'prototype', 'mvp', 'launched'] as const).map((stageType) => (
              <TouchableOpacity
                key={stageType}
                style={[
                  styles.stageButton,
                  stage === stageType && { backgroundColor: getStageColor(stageType) + '20', borderColor: getStageColor(stageType) }
                ]}
                onPress={() => setStage(stageType)}
              >
                <Icon 
                  name={getStageIcon(stageType)} 
                  size={20} 
                  color={stage === stageType ? getStageColor(stageType) : '#666'} 
                />
                <Text style={[
                  styles.stageButtonText,
                  stage === stageType && { color: getStageColor(stageType) }
                ]}>
                  {stageType.charAt(0).toUpperCase() + stageType.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Describe your prototype, its features, and how it works..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
          <Text style={styles.characterCount}>{description.length} characters</Text>
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Prototype Guidelines:</Text>
          <Text style={styles.tipText}>• Clearly describe the problem your prototype solves</Text>
          <Text style={styles.tipText}>• Explain the key features and functionality</Text>
          <Text style={styles.tipText}>• Include technical details and implementation notes</Text>
          <Text style={styles.tipText}>• Share progress updates and next steps</Text>
        </View>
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
  submitButton: {
    backgroundColor: '#1890FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    minHeight: 50,
  },
  stageSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  stageButton: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#fff',
  },
  stageButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginLeft: 8,
  },
  characterCount: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginTop: 4,
  },
  tipsContainer: {
    backgroundColor: '#E6F7FF',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1890FF',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 12,
    color: '#1890FF',
    marginBottom: 4,
  },
});
