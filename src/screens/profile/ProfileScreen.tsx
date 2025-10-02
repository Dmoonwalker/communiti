import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileTabs from '../../components/profile/ProfileTabs';
import PostCard from '../../components/profile/PostCard';
import InnovationCard from '../../components/profile/InnovationCard';
import EducationCard from '../../components/profile/EducationCard';
import ResearchCard from '../../components/profile/ResearchCard';
import { useAuthContext } from '../../context/AuthContext';
import { useProfileViewModel } from '../../viewmodels/ProfileViewModel';

export default function ProfileScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState('Posts');
  const { user } = useAuthContext();
  const viewModel = useProfileViewModel();

  useEffect(() => {
    if (user?.id) {
      viewModel.loadFullProfile(user.id);
    }
  }, [user?.id, viewModel]);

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

  if (!viewModel.profile) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Profile not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const profile = viewModel.profile;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'About':
        return (
          <View style={styles.tabContent}>
            {/* Bio Section */}
            <View style={styles.bioSection}>
              <View style={styles.bioHeader}>
                <Icon name="person-circle" size={24} color="#34B233" />
                <Text style={styles.bioSectionTitle}>About Me</Text>
              </View>
              <View style={styles.bioCard}>
                <Text style={styles.bioText}>
                  {profile.bio || 'No bio available. This user hasn\'t added a bio yet.'}
                </Text>
              </View>
            </View>

            {/* Professional Info */}
            <View style={styles.infoSection}>
              <View style={styles.infoHeader}>
                <Icon name="briefcase" size={24} color="#34B233" />
                <Text style={styles.infoSectionTitle}>Professional Information</Text>
              </View>
              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <View style={styles.infoIconContainer}>
                    <Icon name="person" size={18} color="#34B233" />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Role</Text>
                    <Text style={styles.infoValue}>{profile.role.charAt(0).toUpperCase() + profile.role.slice(1)}</Text>
                  </View>
                </View>

                {profile.location && (
                  <View style={styles.infoRow}>
                    <View style={styles.infoIconContainer}>
                      <Icon name="location" size={18} color="#34B233" />
                    </View>
                    <View style={styles.infoContent}>
                      <Text style={styles.infoLabel}>Location</Text>
                      <Text style={styles.infoValue}>{profile.location}</Text>
                    </View>
                </View>
              )}

                <View style={styles.infoRow}>
                  <View style={styles.infoIconContainer}>
                    <Icon name="calendar" size={18} color="#34B233" />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Member Since</Text>
                    <Text style={styles.infoValue}>
                      {new Date(profile.created_at).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Stats Section */}
            <View style={styles.statsSection}>
              <View style={styles.statsHeader}>
                <Icon name="stats-chart" size={24} color="#34B233" />
                <Text style={styles.statsSectionTitle}>Activity Overview</Text>
              </View>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{viewModel.posts.length}</Text>
                  <Text style={styles.statLabel}>Posts</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{viewModel.innovations.length}</Text>
                  <Text style={styles.statLabel}>Innovations</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{viewModel.research.length}</Text>
                  <Text style={styles.statLabel}>Research</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{viewModel.education.length}</Text>
                  <Text style={styles.statLabel}>Education</Text>
                </View>
              </View>
            </View>

            {/* Quick Actions */}
            <View style={styles.actionsSection}>
              <View style={styles.actionsHeader}>
                <Icon name="settings" size={24} color="#34B233" />
                <Text style={styles.actionsSectionTitle}>Quick Actions</Text>
              </View>
              <View style={styles.actionsGrid}>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('EditProfile')}
                >
                  <Icon name="create" size={20} color="#34B233" />
                  <Text style={styles.actionText}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('AddPost')}
                >
                  <Icon name="add-circle" size={20} color="#34B233" />
                  <Text style={styles.actionText}>Create Post</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('AddInnovation')}
                >
                  <Icon name="bulb" size={20} color="#34B233" />
                  <Text style={styles.actionText}>Add Innovation</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('AddResearch')}
                >
                  <Icon name="book" size={20} color="#34B233" />
                  <Text style={styles.actionText}>Add Research</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );

      case 'Posts':
        return (
          <View style={styles.tabContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>My Posts</Text>
                <TouchableOpacity 
                  style={styles.addButton}
                onPress={() => navigation.navigate('AddPost')}
                >
                  <Icon name="add" size={20} color="#34B233" />
                </TouchableOpacity>
            </View>
            
            {viewModel.postsLoading ? (
              <ActivityIndicator size="large" color="#34B233" />
            ) : viewModel.posts.length > 0 ? (
              viewModel.posts.map((post) => (
                <PostCard
                  key={post.post_id}
                  post={post}
                  likesCount={viewModel.getPostLikesCount(post)}
                  commentsCount={viewModel.getPostCommentsCount(post)}
                  isLiked={viewModel.isPostLikedByUser(post, user?.id || '')}
                  onLike={async (postId) => {
                    if (user?.id) {
                      const isLiked = viewModel.isPostLikedByUser(post, user.id);
                      if (isLiked) {
                        await viewModel.unlikePost(postId, user.id);
                      } else {
                        await viewModel.likePost(postId, user.id);
                      }
                    }
                  }}
                  onComment={(postId) => console.log('Comment on:', postId)}
                  onOptionsPress={(postId) => console.log('Options:', postId)}
                />
              ))
            ) : (
              <Text style={styles.emptyText}>No posts yet</Text>
            )}
          </View>
        );

      case 'Research':
        return (
          <View style={styles.tabContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Research & Publications</Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('AddResearch')}
              >
                <Icon name="add" size={20} color="#34B233" />
              </TouchableOpacity>
            </View>
            
            {viewModel.researchLoading ? (
              <ActivityIndicator size="large" color="#34B233" />
            ) : viewModel.research.length > 0 ? (
              viewModel.research.map((research) => (
                <ResearchCard
                  key={research.research_id}
                  research={research}
                  showActions={true}
                />
              ))
            ) : (
              <Text style={styles.emptyText}>No research published yet</Text>
            )}
          </View>
        );

      case 'Innovations':
        return (
          <View style={styles.tabContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Innovations & Projects</Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('AddInnovation')}
              >
                <Icon name="add" size={20} color="#34B233" />
              </TouchableOpacity>
            </View>
            
            {viewModel.innovationsLoading ? (
              <ActivityIndicator size="large" color="#34B233" />
            ) : viewModel.innovations.length > 0 ? (
              viewModel.innovations.map((innovation) => (
                <InnovationCard
                  key={innovation.innovation_id}
                  innovation={innovation}
                  onPress={(selectedInnovation) => navigation.navigate('InnovationProject', { innovation: selectedInnovation })}
                  showActions={true}
                />
              ))
            ) : (
              <Text style={styles.emptyText}>No innovations yet</Text>
            )}
          </View>
        );

      case 'Education':
        return (
          <View style={styles.tabContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Education & Certifications</Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('AddEducation')}
              >
                <Icon name="add" size={20} color="#34B233" />
              </TouchableOpacity>
            </View>
            
            {viewModel.educationLoading ? (
              <ActivityIndicator size="large" color="#34B233" />
            ) : viewModel.education.length > 0 ? (
              viewModel.education.map((education) => (
                <EducationCard
                  key={education.education_id}
                  education={education}
                  showActions={true}
                />
              ))
            ) : (
              <Text style={styles.emptyText}>No education added yet</Text>
            )}
          </View>
        );

      case 'Media':
        return (
          <View style={styles.tabContent}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Photos & Documents</Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('AddMedia')}
              >
                <Icon name="add" size={20} color="#34B233" />
              </TouchableOpacity>
            </View>
            
            {viewModel.mediaLoading ? (
              <ActivityIndicator size="large" color="#34B233" />
            ) : viewModel.media.length > 0 ? (
            <View style={styles.mediaGrid}>
                {viewModel.media.map((media) => (
                  <TouchableOpacity key={media.media_id} style={styles.mediaCard}>
                  <View style={styles.mediaPreview}>
                      <Icon 
                        name={media.file_url?.includes('.pdf') ? 'document' : 'image'} 
                        size={32} 
                        color="#34B233" 
                      />
                  </View>
                    <Text style={styles.mediaTitle} numberOfLines={2}>
                      {media.title || 'Untitled'}
                    </Text>
                    <Text style={styles.mediaCategory}>
                      {media.description || 'No description'}
                    </Text>
                    <Text style={styles.mediaDate}>
                      {new Date(media.created_at).toLocaleDateString()}
                    </Text>
                </TouchableOpacity>
              ))}
            </View>
            ) : (
              <Text style={styles.emptyText}>No media uploaded yet</Text>
            )}
          </View>
        );

      default:
        return null;
    }
  };

  const tabs = [
    { id: 'About', label: 'About' },
    { id: 'Posts', label: 'Posts', count: viewModel.posts.length },
    { id: 'Research', label: 'Research', count: viewModel.research.length },
    { id: 'Innovations', label: 'Innovations', count: viewModel.innovations.length },
    { id: 'Education', label: 'Education', count: viewModel.education.length },
    { id: 'Media', label: 'Media', count: viewModel.media.length },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ProfileHeader 
        profile={{
          ...profile,
          avatar: profile.name?.split(' ').map(n => n[0]).join('') || 'U',
          connections: 0, // TODO: Add connections count from database
          projects: viewModel.innovations.length,
          publications: viewModel.research.length,
        }}
        isOwnProfile={true}
        onEditPress={() => navigation.navigate('EditProfile')}
      />

      <ProfileTabs 
        tabs={tabs}
        activeTab={activeTab}
        onTabPress={setActiveTab}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#FF6B6B',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 32,
  },
  // Enhanced About tab styles
  bioSection: {
    marginBottom: 20,
  },
  bioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bioSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  bioCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bioText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
  },
  infoSection: {
    marginBottom: 20,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  infoIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  statsSection: {
    marginBottom: 20,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statsSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34B233',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  actionsSection: {
    marginBottom: 20,
  },
  actionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionsSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  linksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  linkText: {
    fontSize: 14,
    color: '#34B233',
    fontWeight: '600',
    marginLeft: 4,
  },
  // Media tab styles
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  mediaCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  mediaPreview: {
    height: 80,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  mediaTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  mediaCategory: {
    fontSize: 10,
    color: '#666',
    marginBottom: 2,
  },
  mediaDate: {
    fontSize: 10,
    color: '#999',
  },
});