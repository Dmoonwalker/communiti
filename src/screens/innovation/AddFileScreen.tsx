import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useInnovationSpaces } from '../../hooks/useInnovationSpaces';

interface AddFileScreenProps {
  navigation: any;
  route: any;
}

export default function AddFileScreen({ navigation, route }: AddFileScreenProps) {
  const viewModel = useInnovationSpaces();
  const spaceId = route?.params?.spaceId || '1';
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a file title');
      return;
    }

    if (!fileUrl.trim()) {
      Alert.alert('Error', 'Please enter a file URL');
      return;
    }

    setIsSubmitting(true);
    
    const success = await viewModel.addFile(spaceId, {
      title: title.trim(),
      description: description.trim() || undefined,
      file_url: fileUrl.trim()
    });

    setIsSubmitting(false);

    if (success) {
      Alert.alert('Success', 'File uploaded successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      Alert.alert('Error', viewModel.error || 'Failed to upload file');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upload File</Text>
        <TouchableOpacity 
          onPress={handleSubmit} 
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Uploading...' : 'Upload'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>File Title</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter file name or title"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>File URL</Text>
          <TextInput
            style={styles.textInput}
            placeholder="https://example.com/file.pdf"
            value={fileUrl}
            onChangeText={setFileUrl}
            keyboardType="url"
            autoCapitalize="none"
          />
          <Text style={styles.helpText}>Upload your file to a cloud service and paste the link here</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Description (optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Describe what this file contains..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.uploadOptions}>
          <Text style={styles.uploadTitle}>📁 Upload Options:</Text>
          
          <View style={styles.optionCard}>
            <Icon name="cloud-upload" size={24} color="#1890FF" />
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Cloud Storage</Text>
              <Text style={styles.optionDescription}>Upload to Google Drive, Dropbox, or OneDrive</Text>
            </View>
          </View>

          <View style={styles.optionCard}>
            <Icon name="document" size={24} color="#34B233" />
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Document Sharing</Text>
              <Text style={styles.optionDescription}>Share via Notion, Confluence, or similar platforms</Text>
            </View>
          </View>

          <View style={styles.optionCard}>
            <Icon name="code-slash" size={24} color="#722ED1" />
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Code Repositories</Text>
              <Text style={styles.optionDescription}>Link to GitHub, GitLab, or Bitbucket repositories</Text>
            </View>
          </View>
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 File Upload Tips:</Text>
          <Text style={styles.tipText}>• Ensure files are publicly accessible</Text>
          <Text style={styles.tipText}>• Use descriptive titles for better organization</Text>
          <Text style={styles.tipText}>• Include version numbers for updated files</Text>
          <Text style={styles.tipText}>• Add descriptions to help team members understand the content</Text>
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
  helpText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  uploadOptions: {
    marginBottom: 24,
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  optionContent: {
    flex: 1,
    marginLeft: 12,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 12,
    color: '#666',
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
