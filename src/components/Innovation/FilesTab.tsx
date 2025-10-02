import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface FileItem {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadDate: string;
  uploadedBy: string;
  icon: string;
}

const SAMPLE_FILES: FileItem[] = [
  {
    id: '1',
    name: 'Project_Proposal_v2.pdf',
    size: '2.4 MB',
    type: 'PDF',
    uploadDate: '2024-01-20',
    uploadedBy: 'Alice Johnson',
    icon: 'document-text'
  },
  {
    id: '2',
    name: 'Prototype_Designs.zip',
    size: '15.8 MB',
    type: 'ZIP',
    uploadDate: '2024-01-18',
    uploadedBy: 'Bob Williams',
    icon: 'archive'
  },
  {
    id: '3',
    name: 'Research_Data.xlsx',
    size: '856 KB',
    type: 'Excel',
    uploadDate: '2024-01-15',
    uploadedBy: 'Sarah Chen',
    icon: 'document'
  },
  {
    id: '4',
    name: 'Meeting_Notes.docx',
    size: '1.2 MB',
    type: 'Word',
    uploadDate: '2024-01-12',
    uploadedBy: 'Mike Rodriguez',
    icon: 'document-text'
  }
];

export default function FilesTab() {
  const [files, setFiles] = useState<FileItem[]>(SAMPLE_FILES);

  const handleUploadFile = () => {
    Alert.alert(
      'Upload File',
      'Choose file type:',
      [
        { text: 'Document', onPress: () => console.log('Upload document') },
        { text: 'Image', onPress: () => console.log('Upload image') },
        { text: 'Video', onPress: () => console.log('Upload video') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleFilePress = (file: FileItem) => {
    Alert.alert(
      file.name,
      `Size: ${file.size}\nType: ${file.type}\nUploaded: ${file.uploadDate}\nBy: ${file.uploadedBy}`,
      [
        { text: 'Download', onPress: () => console.log('Download file') },
        { text: 'Share', onPress: () => console.log('Share file') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const getFileIconColor = (type: string) => {
    switch (type) {
      case 'PDF': return '#FF4444';
      case 'ZIP': return '#FF9900';
      case 'Excel': return '#34B233';
      case 'Word': return '#2196F3';
      default: return '#666';
    }
  };

  return (
    <View style={styles.container}>
      {/* Upload Button */}
      <TouchableOpacity style={styles.uploadButton} onPress={handleUploadFile}>
        <Icon name="cloud-upload" size={20} color="#fff" />
        <Text style={styles.uploadButtonText}>Upload File</Text>
      </TouchableOpacity>

      {/* Files List */}
      <ScrollView style={styles.filesList} showsVerticalScrollIndicator={false}>
        {files.map((file) => (
          <TouchableOpacity
            key={file.id}
            style={styles.fileItem}
            onPress={() => handleFilePress(file)}
            activeOpacity={0.7}
          >
            <View style={styles.fileIcon}>
              <Icon 
                name={file.icon} 
                size={24} 
                color={getFileIconColor(file.type)} 
              />
            </View>
            
            <View style={styles.fileInfo}>
              <Text style={styles.fileName} numberOfLines={1}>
                {file.name}
              </Text>
              <Text style={styles.fileDetails}>
                {file.size} • {file.type} • {file.uploadDate}
              </Text>
              <Text style={styles.uploadedBy}>
                Uploaded by {file.uploadedBy}
              </Text>
            </View>
            
            <TouchableOpacity style={styles.downloadButton}>
              <Icon name="download" size={20} color="#666" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#34B233',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 16,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  filesList: {
    flex: 1,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  fileIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  fileDetails: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  uploadedBy: {
    fontSize: 11,
    color: '#999',
  },
  downloadButton: {
    padding: 8,
  },
});
