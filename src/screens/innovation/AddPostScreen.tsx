import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useInnovationSpaces } from '../../hooks/useInnovationSpaces';

interface AddPostScreenProps {
  navigation: any;
  route: any;
}

export default function AddPostScreen({ navigation, route }: AddPostScreenProps) {
  const viewModel = useInnovationSpaces();
  const spaceId = route?.params?.spaceId || '1';
  
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) {
      Alert.alert('Error', 'Please enter post content');
      return;
    }

    setIsSubmitting(true);
    
    const success = await viewModel.addPost(spaceId, {
      content: content.trim(),
      tags: tags ? tags.split(',').map(tag => tag.trim()) : []
    });

    setIsSubmitting(false);

    if (success) {
      Alert.alert('Success', 'Post created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      Alert.alert('Error', viewModel.error || 'Failed to create post');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Post</Text>
        <TouchableOpacity 
          onPress={handleSubmit} 
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Posting...' : 'Post'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>What's happening in your innovation space?</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Share updates, insights, or ask questions..."
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
          <Text style={styles.characterCount}>{content.length} characters</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Tags (optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g., AI, Agriculture, Sustainability"
            value={tags}
            onChangeText={setTags}
          />
          <Text style={styles.helpText}>Separate multiple tags with commas</Text>
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Tips for great posts:</Text>
          <Text style={styles.tipText}>• Share progress updates and milestones</Text>
          <Text style={styles.tipText}>• Ask questions to get expert feedback</Text>
          <Text style={styles.tipText}>• Share insights and learnings</Text>
          <Text style={styles.tipText}>• Tag relevant sectors for better visibility</Text>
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
