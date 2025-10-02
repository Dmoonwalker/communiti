import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Project {
  id: string;
  title: string;
  coverImage: string;
  status: string;
  statusColor: string;
  roles: string[];
  isMember: boolean;
}

interface ProjectHeaderProps {
  project: Project;
}

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <View style={styles.header}>
      {/* Pitch Deck Video as Cover */}
      <View style={styles.coverSection}>
        <View style={styles.pitchDeckCover}>
          <View style={styles.videoOverlay}>
            <Text style={styles.playIcon}>▶️</Text>
            <Text style={styles.videoTitle}>Pitch Deck Video</Text>
            <Text style={styles.videoDuration}>2:45</Text>
          </View>
        </View>
      </View>

      {/* Compact Profile Section */}
      <View style={styles.profileSection}>
        <View style={styles.profileInfo}>
          <View style={styles.profileHeader}>
            <View style={styles.profilePicture}>
              <Text style={styles.profileInitials}>JD</Text>
            </View>
            <View style={styles.titleStatusContainer}>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <View style={styles.statusContainer}>
                <View style={[styles.statusBadge, { backgroundColor: project.statusColor }]}>
                  <Text style={styles.statusText}>{project.status}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.actionsRow}>
          <View style={styles.rolesContainer}>
            {project.roles.slice(0, 2).map((role, index) => (
              <View key={index} style={styles.roleBadge}>
                <Text style={styles.roleText}>{role}</Text>
              </View>
            ))}
            {project.roles.length > 2 && (
              <View style={styles.roleBadge}>
                <Text style={styles.roleText}>+{project.roles.length - 2}</Text>
              </View>
            )}
          </View>
          
          {!project.isMember && (
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinButtonText}>Join</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    paddingBottom: 12,
  },
  coverSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  pitchDeckCover: {
    width: '100%',
    height: 180,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  videoOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  videoTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  videoDuration: {
    color: '#ccc',
    fontSize: 14,
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  profileInfo: {
    marginBottom: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  profilePicture: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  profileInitials: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  titleStatusContainer: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  statusContainer: {
    marginBottom: 0,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rolesContainer: {
    flexDirection: 'row',
    flex: 1,
  },
  roleBadge: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginRight: 6,
  },
  roleText: {
    color: '#34B233',
    fontSize: 11,
    fontWeight: '500',
  },
  joinButton: {
    backgroundColor: '#34B233',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
