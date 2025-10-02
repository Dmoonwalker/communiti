import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuthContext } from '../../context/AuthContext';
import { useProfileViewModel } from '../../viewmodels/ProfileViewModel';

export default function AddInnovationScreen({ navigation }: any) {
  const { user } = useAuthContext();
  const viewModel = useProfileViewModel();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    pitch_video_url: '',
    version: 'v1.0',
    specs: {},
    media_urls: []
  });


  const handleSave = async () => {
    if (!formData.title.trim()) {
      Alert.alert('Error', 'Please enter a title for your innovation');
      return;
    }

    if (!user?.id) {
      Alert.alert('Error', 'User not found');
      return;
    }

    setLoading(true);
    try {
      const innovationData = {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        pitch_video_url: formData.pitch_video_url.trim() || null,
        version: formData.version,
        specs: formData.specs,
        media_urls: formData.media_urls,
      };

      const success = await viewModel.createInnovation(user.id, innovationData);
      
      if (success) {
        Alert.alert('Success', 'Innovation added successfully!', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      } else {
        Alert.alert('Error', 'Failed to add innovation. Please try again.');
      }
    } catch (error) {
      console.error('Add innovation error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Innovation</Text>
        <TouchableOpacity 
          onPress={handleSave} 
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.saveButtonText}>Save</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          {/* Title */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Project Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter innovation project title"
              placeholderTextColor="#999"
              value={formData.title}
              onChangeText={(value) => updateFormData('title', value)}
            />
          </View>

          {/* Description */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your innovation project, its goals, and impact"
              placeholderTextColor="#999"
              value={formData.description}
              onChangeText={(value) => updateFormData('description', value)}
              multiline
              numberOfLines={6}
            />
          </View>

          {/* Pitch Video URL */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Pitch Video URL</Text>
            <TextInput
              style={styles.input}
              placeholder="https://youtube.com/watch?v=..."
              placeholderTextColor="#999"
              value={formData.pitch_video_url}
              onChangeText={(value) => updateFormData('pitch_video_url', value)}
              keyboardType="url"
              autoCapitalize="none"
            />
            <Text style={styles.helperText}>
              Upload your pitch video to YouTube or Vimeo and paste the URL here
            </Text>
          </View>

          {/* Version */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Version</Text>
            <TextInput
              style={styles.input}
              placeholder="v1.0"
              placeholderTextColor="#999"
              value={formData.version}
              onChangeText={(value) => updateFormData('version', value)}
            />
          </View>

          {/* Media Upload Placeholder */}
          <View style={styles.uploadSection}>
            <Text style={styles.label}>Project Images (Coming Soon)</Text>
            <TouchableOpacity style={styles.uploadButton} disabled>
              <Icon name="image-outline" size={24} color="#999" />
              <Text style={[styles.uploadText, { color: '#999' }]}>Upload Project Images</Text>
            </TouchableOpacity>
            <Text style={styles.helperText}>
              Media upload feature will be available soon
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  saveButton: {
    backgroundColor: '#34B233',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  saveButtonDisabled: {
    backgroundColor: '#CCC',
  },
  content: {
    flex: 1,
  },
  form: {
    padding: 16,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  helperText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  uploadSection: {
    marginTop: 8,
    marginBottom: 20,
  },
  uploadButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
  },
  uploadText: {
    fontSize: 14,
    color: '#34B233',
    fontWeight: '600',
    marginTop: 8,
  },
});
