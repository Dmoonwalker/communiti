import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Update {
  id: string;
  author: string;
  time: string;
  text: string;
  avatarText: string;
  likes: number;
  comments: number;
}

interface UpdatesTabProps {
  updates: Update[];
  enableAdd?: boolean;
  onAddPress?: () => void;
}

export default function UpdatesTab({ updates, enableAdd = false, onAddPress }: UpdatesTabProps) {
  return (
    <View style={styles.tabContent}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Project Updates</Text>
        {enableAdd && (
          <TouchableOpacity style={styles.addButton} onPress={onAddPress}>
            <Text style={styles.addButtonText}>+ Add Post</Text>
          </TouchableOpacity>
        )}
      </View>
      {updates.map((update) => (
        <View key={update.id} style={styles.updateItem}>
          <View style={styles.updateHeader}>
            <View style={styles.updateAvatar}>
              <Text style={styles.updateAvatarText}>{update.avatarText}</Text>
            </View>
            <View style={styles.updateInfo}>
              <Text style={styles.updateAuthor}>{update.author}</Text>
              <Text style={styles.updateTime}>{update.time}</Text>
            </View>
          </View>
          <Text style={styles.updateText}>{update.text}</Text>
          <View style={styles.updateActions}>
            <TouchableOpacity style={styles.updateAction}>
              <Text style={styles.updateActionText}>❤️ {update.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.updateAction}>
              <Text style={styles.updateActionText}>💬 {update.comments}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: '#E6F7FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  addButtonText: {
    color: '#1890FF',
    fontWeight: '600',
  },
  updateItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  updateHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  updateAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  updateAvatarText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  updateInfo: {
    flex: 1,
  },
  updateAuthor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  updateTime: {
    fontSize: 12,
    color: '#999',
  },
  updateText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  updateActions: {
    flexDirection: 'row',
  },
  updateAction: {
    marginRight: 16,
  },
  updateActionText: {
    fontSize: 14,
    color: '#666',
  },
});
