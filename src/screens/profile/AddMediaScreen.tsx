import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

export default function AddMediaScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Professional',
    type: 'image'
  });

  const [selectedFiles, setSelectedFiles] = useState<any[]>([]);

  const categories = ['Professional', 'Academic', 'Projects', 'Personal', 'Awards', 'Certificates'];
  const mediaTypes = [
    { key: 'image', label: 'Image', icon: 'image-outline' },
    { key: 'document', label: 'Document', icon: 'document-outline' },
    { key: 'video', label: 'Video', icon: 'videocam-outline' },
    { key: 'audio', label: 'Audio', icon: 'musical-notes-outline' }
  ];

  const handleSave = () => {
    if (!formData.title.trim()) {
      Alert.alert('Error', 'Please provide a title for your media');
      return;
    }

    if (selectedFiles.length === 0) {
      Alert.alert('Error', 'Please select at least one file to upload');
      return;
    }

    // In real app, upload files and save to backend
    Alert.alert(
      'Success',
      'Media uploaded successfully!',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileSelect = (type: string) => {
    // In real app, open file picker based on type
    const mockFile = {
      id: Date.now().toString(),
      name: `sample_${type}_file.${type === 'image' ? 'jpg' : type === 'video' ? 'mp4' : type === 'audio' ? 'mp3' : 'pdf'}`,
      type: type,
      size: Math.floor(Math.random() * 5000000) + 100000, // Random size
      uri: 'mock_uri'
    };
    
    setSelectedFiles(prev => [...prev, mockFile]);
    Alert.alert('File Selected', `${mockFile.name} has been selected for upload`);
  };

  const removeFile = (fileId: string) => {
    setSelectedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return 'image';
      case 'video': return 'videocam';
      case 'audio': return 'musical-notes';
      case 'document': return 'document-text';
      default: return 'document';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Media</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          {/* Media Type Selection */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Media Type</Text>
            <View style={styles.typeGrid}>
              {mediaTypes.map((type) => (
                <TouchableOpacity
                  key={type.key}
                  style={[styles.typeButton, formData.type === type.key && styles.selectedTypeButton]}
                  onPress={() => updateFormData('type', type.key)}
                >
                  <Icon 
                    name={type.icon} 
                    size={24} 
                    color={formData.type === type.key ? '#fff' : '#34B233'} 
                  />
                  <Text style={[styles.typeText, formData.type === type.key && styles.selectedTypeText]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* File Upload Area */}
          <View style={styles.uploadArea}>
            <Text style={styles.label}>Select Files</Text>
            <TouchableOpacity 
              style={styles.uploadButton}
              onPress={() => handleFileSelect(formData.type)}
            >
              <Icon name="cloud-upload-outline" size={32} color="#34B233" />
              <Text style={styles.uploadMainText}>Choose {formData.type}s to upload</Text>
              <Text style={styles.uploadSubText}>
                {formData.type === 'image' ? 'JPG, PNG, GIF up to 10MB' :
                 formData.type === 'video' ? 'MP4, MOV up to 100MB' :
                 formData.type === 'audio' ? 'MP3, WAV up to 50MB' :
                 'PDF, DOC, DOCX up to 25MB'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Selected Files */}
          {selectedFiles.length > 0 && (
            <View style={styles.selectedFilesContainer}>
              <Text style={styles.label}>Selected Files ({selectedFiles.length})</Text>
              {selectedFiles.map((file) => (
                <View key={file.id} style={styles.fileItem}>
                  <Icon name={getFileIcon(file.type)} size={24} color="#34B233" />
                  <View style={styles.fileInfo}>
                    <Text style={styles.fileName}>{file.name}</Text>
                    <Text style={styles.fileSize}>{formatFileSize(file.size)}</Text>
                  </View>
                  <TouchableOpacity onPress={() => removeFile(file.id)} style={styles.removeButton}>
                    <Icon name="close-circle" size={20} color="#FF4444" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* Title */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter a title for your media"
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
              placeholder="Add a description or context for this media"
              placeholderTextColor="#999"
              value={formData.description}
              onChangeText={(value) => updateFormData('description', value)}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Category */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryContainer}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[styles.categoryButton, formData.category === category && styles.selectedCategoryButton]}
                  onPress={() => updateFormData('category', category)}
                >
                  <Text style={[styles.categoryText, formData.category === category && styles.selectedCategoryText]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Privacy Settings */}
          <View style={styles.privacySection}>
            <Text style={styles.label}>Privacy</Text>
            <View style={styles.privacyOptions}>
              <TouchableOpacity style={styles.privacyOption}>
                <Icon name="globe" size={20} color="#34B233" />
                <View style={styles.privacyInfo}>
                  <Text style={styles.privacyTitle}>Public</Text>
                  <Text style={styles.privacyDescription}>Anyone can see this media</Text>
                </View>
                <Icon name="radio-button-on" size={20} color="#34B233" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.privacyOption}>
                <Icon name="people" size={20} color="#666" />
                <View style={styles.privacyInfo}>
                  <Text style={styles.privacyTitle}>Connections Only</Text>
                  <Text style={styles.privacyDescription}>Only your connections can see this</Text>
                </View>
                <Icon name="radio-button-off" size={20} color="#666" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.privacyOption}>
                <Icon name="lock-closed" size={20} color="#666" />
                <View style={styles.privacyInfo}>
                  <Text style={styles.privacyTitle}>Private</Text>
                  <Text style={styles.privacyDescription}>Only you can see this media</Text>
                </View>
                <Icon name="radio-button-off" size={20} color="#666" />
              </TouchableOpacity>
            </View>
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
    marginBottom: 8,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  typeButton: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  selectedTypeButton: {
    backgroundColor: '#34B233',
    borderColor: '#34B233',
  },
  typeText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginTop: 4,
  },
  selectedTypeText: {
    color: '#fff',
  },
  uploadArea: {
    marginBottom: 20,
  },
  uploadButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
  },
  uploadMainText: {
    fontSize: 16,
    color: '#34B233',
    fontWeight: '600',
    marginTop: 8,
  },
  uploadSubText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
    textAlign: 'center',
  },
  selectedFilesContainer: {
    marginBottom: 20,
  },
  fileItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  fileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  fileName: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  fileSize: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  removeButton: {
    padding: 4,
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
    height: 100,
    textAlignVertical: 'top',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryButton: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  selectedCategoryButton: {
    backgroundColor: '#34B233',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  privacySection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  privacyOptions: {
    marginTop: 8,
  },
  privacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  privacyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  privacyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  privacyDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
