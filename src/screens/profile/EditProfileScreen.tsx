import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuthContext } from '../../context/AuthContext';
import { useProfileViewModel } from '../../viewmodels/ProfileViewModel';

export default function EditProfileScreen({ navigation }: any) {
  const { user } = useAuthContext();
  const viewModel = useProfileViewModel();
  
  // Editable fields (from Profile model)
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    location: '',
  });

  // Static dummy data (not editable)
  const staticData = {
    title: 'AI Research Scientist & Innovation Lead',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    website: 'https://sarahjohnson.ai',
    linkedin: 'linkedin.com/in/sarah-johnson-ai',
    github: 'github.com/sarah-johnson'
  };

  useEffect(() => {
    if (user?.id) {
      viewModel.loadFullProfile(user.id);
    }
  }, [user?.id, viewModel]);

  useEffect(() => {
    if (viewModel.profile) {
      setFormData({
        name: viewModel.profile.name || '',
        bio: viewModel.profile.bio || '',
        location: viewModel.profile.location || '',
      });
    }
  }, [viewModel.profile]);

  const handleSave = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Name is required');
      return;
    }

    if (!user?.id) {
      Alert.alert('Error', 'User not found');
      return;
    }

    try {
      const success = await viewModel.updateProfile(user.id, {
        name: formData.name.trim(),
        bio: formData.bio.trim() || undefined,
        location: formData.location.trim() || undefined,
      });

      if (success) {
        Alert.alert(
          'Success',
          'Profile updated successfully!',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        Alert.alert('Error', 'Failed to update profile. Please try again.');
      }
    } catch (error) {
      console.error('Update profile error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (viewModel.profileLoading && !viewModel.profile) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#34B233" />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          {/* Profile Picture Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {formData.name ? formData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
              </Text>
            </View>
            <TouchableOpacity style={styles.changeAvatarButton}>
              <Icon name="camera" size={16} color="#34B233" />
              <Text style={styles.changeAvatarText}>Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Basic Information */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Basic Information</Text>
            
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#999"
                value={formData.name}
                onChangeText={(value) => updateFormData('name', value)}
              />
            </View>

            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Professional Title</Text>
              <View style={styles.staticField}>
                <Text style={styles.staticText}>{staticData.title}</Text>
                <Text style={styles.staticNote}>Coming soon</Text>
              </View>
            </View>

            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Bio</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Tell others about yourself, your expertise, and interests"
                placeholderTextColor="#999"
                value={formData.bio}
                onChangeText={(value) => updateFormData('bio', value)}
                multiline
                numberOfLines={5}
              />
            </View>

            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., San Francisco, CA"
                placeholderTextColor="#999"
                value={formData.location}
                onChangeText={(value) => updateFormData('location', value)}
              />
            </View>
          </View>

          {/* Contact Information */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.staticField}>
                <Text style={styles.staticText}>{staticData.email}</Text>
                <Text style={styles.staticNote}>Coming soon</Text>
              </View>
            </View>

            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Phone Number</Text>
              <View style={styles.staticField}>
                <Text style={styles.staticText}>{staticData.phone}</Text>
                <Text style={styles.staticNote}>Coming soon</Text>
              </View>
            </View>
          </View>

          {/* Social Links */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Professional Links</Text>
            
            <View style={styles.fieldContainer}>
              <View style={styles.staticLinkContainer}>
                <Icon name="globe" size={20} color="#666" />
                <View style={styles.staticLinkContent}>
                  <Text style={styles.staticText}>{staticData.website}</Text>
                  <Text style={styles.staticNote}>Coming soon</Text>
                </View>
              </View>
            </View>

            <View style={styles.fieldContainer}>
              <View style={styles.staticLinkContainer}>
                <Icon name="logo-linkedin" size={20} color="#0077B5" />
                <View style={styles.staticLinkContent}>
                  <Text style={styles.staticText}>{staticData.linkedin}</Text>
                  <Text style={styles.staticNote}>Coming soon</Text>
                </View>
              </View>
            </View>

            <View style={styles.fieldContainer}>
              <View style={styles.staticLinkContainer}>
                <Icon name="logo-github" size={20} color="#333" />
                <View style={styles.staticLinkContent}>
                  <Text style={styles.staticText}>{staticData.github}</Text>
                  <Text style={styles.staticNote}>Coming soon</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Privacy Settings */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Privacy Settings</Text>
            
            <View style={styles.privacyOption}>
              <View style={styles.privacyInfo}>
                <Text style={styles.privacyLabel}>Profile Visibility</Text>
                <Text style={styles.privacyDescription}>Who can see your profile</Text>
              </View>
              <TouchableOpacity style={styles.privacyValue}>
                <Text style={styles.privacyValueText}>Public</Text>
                <Icon name="chevron-forward" size={16} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.privacyOption}>
              <View style={styles.privacyInfo}>
                <Text style={styles.privacyLabel}>Contact Information</Text>
                <Text style={styles.privacyDescription}>Who can see your email and phone</Text>
              </View>
              <TouchableOpacity style={styles.privacyValue}>
                <Text style={styles.privacyValueText}>Connections</Text>
                <Icon name="chevron-forward" size={16} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.privacyOption}>
              <View style={styles.privacyInfo}>
                <Text style={styles.privacyLabel}>Activity Status</Text>
                <Text style={styles.privacyDescription}>Show when you're online</Text>
              </View>
              <TouchableOpacity style={styles.privacyToggle}>
                <Icon name="toggle" size={24} color="#34B233" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Account Actions */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="key" size={20} color="#666" />
              <Text style={styles.actionText}>Change Password</Text>
              <Icon name="chevron-forward" size={16} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Icon name="notifications" size={20} color="#666" />
              <Text style={styles.actionText}>Notification Settings</Text>
              <Icon name="chevron-forward" size={16} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Icon name="download" size={20} color="#666" />
              <Text style={styles.actionText}>Export Data</Text>
              <Icon name="chevron-forward" size={16} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionButton, styles.dangerButton]}>
              <Icon name="trash" size={20} color="#FF4444" />
              <Text style={[styles.actionText, styles.dangerText]}>Delete Account</Text>
              <Icon name="chevron-forward" size={16} color="#FF4444" />
            </TouchableOpacity>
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
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  changeAvatarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  changeAvatarText: {
    fontSize: 14,
    color: '#34B233',
    fontWeight: '600',
    marginLeft: 4,
  },
  sectionContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  linkInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  linkInput: {
    flex: 1,
    padding: 12,
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
  },
  privacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  privacyInfo: {
    flex: 1,
  },
  privacyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  privacyDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  privacyValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  privacyValueText: {
    fontSize: 14,
    color: '#666',
    marginRight: 4,
  },
  privacyToggle: {
    padding: 4,
  },
  actionsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  actionText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    marginLeft: 12,
  },
  dangerButton: {
    borderBottomWidth: 0,
  },
  dangerText: {
    color: '#FF4444',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  staticField: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  staticText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  staticNote: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  staticLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  staticLinkContent: {
    flex: 1,
    marginLeft: 8,
  },
});
