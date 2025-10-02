import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ProfileHeaderProps {
  profile: any;
  isOwnProfile: boolean;
  onEditPress: () => void;
}

export default function ProfileHeader({ profile, isOwnProfile, onEditPress }: ProfileHeaderProps) {
  return (
    <View style={styles.profileHeader}>
      <View style={styles.profileTop}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.avatar}</Text>
          </View>
          {isOwnProfile && (
            <TouchableOpacity style={styles.editAvatarButton}>
              <Icon name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.profileInfo}>
          <View style={styles.nameContainer}>
            <Text style={styles.profileName}>{profile.name}</Text>
            {isOwnProfile && (
              <TouchableOpacity style={styles.editButton} onPress={onEditPress}>
                <Icon name="create-outline" size={18} color="#34B233" />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.profileTitle}>{profile.title}</Text>
          <Text style={styles.profileLocation}>📍 {profile.location}</Text>
          {profile.university && (
            <Text style={styles.profileUniversity}>🏛️ {profile.university}</Text>
          )}
          {profile.department && (
            <Text style={styles.profileDepartment}>{profile.department}</Text>
          )}
        </View>
      </View>

      <View style={styles.profileStats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{profile.connections || 0}</Text>
          <Text style={styles.statLabel}>Connections</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{profile.projects || 0}</Text>
          <Text style={styles.statLabel}>Projects</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{profile.publications || 0}</Text>
          <Text style={styles.statLabel}>Publications</Text>
        </View>
      </View>

      {profile.bio && (
        <View style={styles.bioSection}>
          <Text style={styles.bioText}>{profile.bio}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#34B233',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#666',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  editButton: {
    backgroundColor: '#E8F5E8',
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  profileUniversity: {
    fontSize: 14,
    color: '#34B233',
    fontWeight: '500',
    marginBottom: 2,
  },
  profileDepartment: {
    fontSize: 14,
    color: '#666',
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F0F0',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  bioSection: {
    paddingTop: 12,
  },
  bioText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});
