import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useInnovationSpaces } from '../../hooks/useInnovationSpaces';

interface AddExpertInputScreenProps {
  navigation: any;
  route: any;
}

export default function AddExpertInputScreen({ navigation, route }: AddExpertInputScreenProps) {
  const viewModel = useInnovationSpaces();
  const spaceId = route?.params?.spaceId || '1';
  
  const [inputType, setInputType] = useState<'mentorship' | 'resource' | 'funding'>('mentorship');
  const [content, setContent] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) {
      Alert.alert('Error', 'Please enter your expert input');
      return;
    }

    setIsSubmitting(true);
    
    const success = await viewModel.addExpertInput(spaceId, {
      input_type: inputType,
      content: content.trim(),
      attachment_url: attachmentUrl.trim() || undefined
    });

    setIsSubmitting(false);

    if (success) {
      Alert.alert('Success', 'Expert input added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      Alert.alert('Error', viewModel.error || 'Failed to add expert input');
    }
  };

  const getInputTypeIcon = (type: string) => {
    switch (type) {
      case 'mentorship': return 'school';
      case 'resource': return 'library';
      case 'funding': return 'cash';
      default: return 'help-circle';
    }
  };

  const getInputTypeColor = (type: string) => {
    switch (type) {
      case 'mentorship': return '#722ED1';
      case 'resource': return '#1890FF';
      case 'funding': return '#34B233';
      default: return '#666';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Expert Input</Text>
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
          <Text style={styles.label}>Input Type</Text>
          <View style={styles.typeSelector}>
            {(['mentorship', 'resource', 'funding'] as const).map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.typeButton,
                  inputType === type && { backgroundColor: getInputTypeColor(type) + '20', borderColor: getInputTypeColor(type) }
                ]}
                onPress={() => setInputType(type)}
              >
                <Icon 
                  name={getInputTypeIcon(type)} 
                  size={20} 
                  color={inputType === type ? getInputTypeColor(type) : '#666'} 
                />
                <Text style={[
                  styles.typeButtonText,
                  inputType === type && { color: getInputTypeColor(type) }
                ]}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Your Expert Input</Text>
          <TextInput
            style={styles.textInput}
            placeholder={
              inputType === 'mentorship' ? 'Share your mentorship guidance and strategic advice...' :
              inputType === 'resource' ? 'Provide resources, tools, or knowledge...' :
              'Share funding opportunities, investment advice, or financial guidance...'
            }
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
          <Text style={styles.characterCount}>{content.length} characters</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Attachment URL (optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="https://example.com/document.pdf"
            value={attachmentUrl}
            onChangeText={setAttachmentUrl}
            keyboardType="url"
            autoCapitalize="none"
          />
          <Text style={styles.helpText}>Link to relevant documents, presentations, or resources</Text>
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Expert Input Guidelines:</Text>
          <Text style={styles.tipText}>• Be specific and actionable in your advice</Text>
          <Text style={styles.tipText}>• Share relevant industry experience</Text>
          <Text style={styles.tipText}>• Provide constructive feedback</Text>
          <Text style={styles.tipText}>• Include supporting resources when available</Text>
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
  typeSelector: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#fff',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginLeft: 8,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    minHeight: 120,
  },
  characterCount: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginTop: 4,
  },
  helpText: {
    fontSize: 12,
    color: '#666',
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
