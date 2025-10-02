import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import Svg, { Path, Circle } from 'react-native-svg';

// Dummy project data
const DUMMY_PROJECT = {
  id: 'dummy-1',
  title: 'Agricultural Drone',
  ownerName: 'Dr Joseph Jerammi',
  pitch: 'Phase 2 prototype build complete our Agricultural drone is ready for testing...',
  description: 'Phase 2 prototype build complete our Agricultural drone is ready for testing...',
  roles: ['Developer', 'Designer', 'Researcher'],
  coverImage: '🚁',
  status: 'Active',
  statusColor: '#34B233',
  cover_image_url: require('../../assets/project-cover-1.png'),
  project_images: [
    require('../../assets/project-cover.png'),
    require('../../assets/project-cover.png')
  ],
};

export default function InnovationListScreen({ navigation }: any) {
  const [spaces] = useState<any[]>([DUMMY_PROJECT]);
  const [loading] = useState<boolean>(false);

  const handleProjectPress = (space: any) => {
    navigation.navigate('InnovationProject', { spaceId: space.id });
  };
  
  const handleCreateSpace = () => {
    navigation.navigate('CreateInnovationSpace');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#F97316" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Projects</Text>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Project Cards */}
        {spaces.map((space: any, index: number) => (
              <View key={space.id || index}>
                <TouchableOpacity
                  style={styles.projectContent}
                  onPress={() => handleProjectPress(space)}
                  activeOpacity={0.9}
                >
                  {/* Member Count Badge */}
                  <View style={styles.memberBadge}>
                    <Svg width={4} height={5} viewBox="0 0 4 5" fill="none">
                      <Circle cx={2} cy={2.5} r={2} fill="#ED8322" />
                    </Svg>
                    <Text style={styles.memberBadgeText}>
                      {space.roles?.length || 0} members online
                    </Text>
                  </View>

                  {/* Project Header */}
                  <View style={styles.projectHeader}>
                    <Text style={styles.projectTitle}>{space.title}</Text>
                    <Text style={styles.projectAuthor}>
                      By {space.ownerName || 'Dr Joseph Jerammi'}
                    </Text>
                  </View>

                  {/* Project Description */}
                  <Text style={styles.projectDescription} numberOfLines={2}>
                    {space.pitch || space.description || 'Phase 2 prototype build complete our Agricultural drone is ready for testing...'}
                  </Text>

                  {/* Project Images */}
                  <View style={styles.imagesContainer}>
                    {(space.project_images || []).slice(0, 2).map((imageSource: any, index: number) => (
                      <Image 
                        key={index}
                        source={typeof imageSource === 'string' ? { uri: imageSource } : imageSource}
                        style={styles.projectImage}
                        resizeMode="cover"
                      />
                    ))}
                  </View>

                  {/* Custom Arrow Icon */}
                  <TouchableOpacity 
                    style={styles.arrowButton}
                    onPress={() => handleProjectPress(space)}
                  >
                    <Svg width="36" height="22" viewBox="0 0 36 22" fill="none">
                      <Path 
                        d="M1 11H35M35 11L22.25 21M35 11L22.25 1" 
                        stroke="#5E5E5E" 
                        strokeOpacity="0.64" 
                        strokeWidth="1.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </TouchableOpacity>
                </TouchableOpacity>

                {/* Separator Line */}
                <View style={styles.separator} />
              </View>
        ))}
      </ScrollView>

      {/* Create Button - Fixed at Bottom */}
      <View style={styles.createButtonContainer}>
        <TouchableOpacity style={styles.createButton} onPress={handleCreateSpace}>
          <Text style={styles.createButtonText}>Create New Project</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 7,
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 29,
    fontWeight: '600',
    color: '#111827',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100, // Space for fixed button
  },
  projectContent: {
    backgroundColor: '#fff',
    padding: 20,
    position: 'relative',
  },
  memberBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#FEF3C7',
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberBadgeText: {
    fontSize: 12,
    color: '#D97706',
    fontWeight: '600',
    marginLeft: 6,
  },
  projectHeader: {
    marginBottom: 8,
    paddingRight: 120, // Space for badge
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  projectAuthor: {
    fontSize: 13,
    color: '#6B7280',
  },
  projectDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 16,
  },
  imagesContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 12,
  },
  projectImage: {
    flex: 1,
    height: 120,
    borderRadius: 12,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 20,
  },
  arrowButton: {
    marginTop: 28,
    alignSelf: 'flex-end',
  },
  createButtonContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  createButton: {
    backgroundColor: '#ED8322',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 144,
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
});