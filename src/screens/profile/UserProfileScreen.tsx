import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

// Sample user data (different from the logged-in user)
const SAMPLE_USER_PROFILE = {
  id: '2',
  name: 'Dr. Michael Chen',
  title: 'Senior Machine Learning Engineer',
  bio: 'Experienced ML engineer specializing in computer vision and natural language processing. Passionate about building AI solutions that make a positive impact on society.',
  location: 'New York, NY',
  university: 'MIT',
  department: 'Computer Science & AI Lab',
  avatar: 'MC',
  email: 'michael.chen@email.com',
  website: 'https://michaelchen.ai',
  linkedin: 'linkedin.com/in/michael-chen-ai',
  github: 'github.com/michael-chen',
  joinDate: '2022-08-20',
  followers: 892,
  following: 1156,
  projects: 18,
  isOwnProfile: false
};

const SAMPLE_USER_RESEARCH = [
  {
    id: '1',
    title: 'Transformer Models for Real-time Language Translation',
    abstract: 'This research explores optimized transformer architectures for real-time multilingual translation with minimal latency...',
    authors: ['Michael Chen', 'Anna Rodriguez', 'James Kim'],
    journal: 'ACL 2024',
    date: '2024-02-20',
    type: 'Published',
    tags: ['NLP', 'Transformers', 'Translation', 'Real-time']
  },
  {
    id: '2',
    title: 'Federated Learning in Edge Computing Environments',
    abstract: 'Novel approaches to federated learning optimization for resource-constrained edge devices...',
    authors: ['Michael Chen', 'Lisa Zhang'],
    date: '2024-03-01',
    type: 'In Review',
    tags: ['Federated Learning', 'Edge Computing', 'Optimization']
  }
];

const SAMPLE_USER_INNOVATIONS = [
  {
    id: '1',
    title: 'Real-time Language Translator',
    description: 'AI-powered real-time translation app supporting 50+ languages with voice and text input',
    category: 'Natural Language Processing',
    status: 'Active',
    startDate: '2023-05-01',
    technologies: ['Python', 'PyTorch', 'React Native', 'FastAPI'],
    role: 'Lead Engineer',
    thumbnail: '🗣️',
    images: ['🗣️', '🌐', '💬', '🎯', '📱']
  },
  {
    id: '2',
    title: 'Smart Document Analyzer',
    description: 'Document processing system using computer vision and NLP for automated content extraction',
    category: 'Computer Vision',
    status: 'Completed',
    startDate: '2022-11-15',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'FastAPI'],
    role: 'Technical Lead',
    thumbnail: '📄',
    images: ['📄', '🔍', '🤖', '📊', '⚡']
  }
];

const SAMPLE_USER_EDUCATION = [
  {
    id: '1',
    institution: 'MIT',
    degree: 'M.S.',
    field: 'Computer Science & Artificial Intelligence',
    startYear: '2019',
    endYear: '2021',
    current: false,
    description: 'Focused on machine learning and computer vision research. Thesis on "Efficient Neural Networks for Mobile Devices"',
    gpa: '3.9'
  },
  {
    id: '2',
    institution: 'UC Berkeley',
    degree: 'B.S.',
    field: 'Electrical Engineering & Computer Science',
    startYear: '2015',
    endYear: '2019',
    current: false,
    gpa: '3.8'
  }
];

const SAMPLE_USER_POSTS = [
  {
    id: '1',
    content: 'Just finished implementing a real-time translation system that works across 50+ languages! The transformer architecture optimizations we developed reduced latency by 40%. Excited to share this with the community soon! 🌐💬 #NLP #AI #Translation',
    timestamp: '2024-01-22T11:15:00Z',
    likes: 124,
    comments: 31,
    shares: 18,
    images: ['🌐', '💬', '⚡'],
    tags: ['NLP', 'AI', 'Translation'],
    type: 'project_update'
  },
  {
    id: '2',
    content: 'Amazing discussion at MIT\'s AI Lab today about the future of federated learning in edge computing. The potential for privacy-preserving AI is incredible! Thanks to everyone who participated 🧠🔬',
    timestamp: '2024-01-19T15:30:00Z',
    likes: 87,
    comments: 19,
    shares: 12,
    images: ['🧠', '🔬'],
    tags: ['MIT', 'AI', 'Privacy'],
    type: 'event_update'
  },
  {
    id: '3',
    content: 'Our paper on "Federated Learning in Edge Computing Environments" just got accepted for review! Collaboration with @LisaZhang has been fantastic. Can\'t wait to share our findings with the research community 📄🎉',
    timestamp: '2024-01-17T09:45:00Z',
    likes: 156,
    comments: 42,
    shares: 25,
    images: ['📄', '🎉'],
    tags: ['Research', 'FederatedLearning', 'EdgeComputing'],
    type: 'research_update'
  },
  {
    id: '4',
    content: 'Working on optimizing neural networks for mobile devices. The challenge is maintaining accuracy while reducing computational load. Progress is looking promising! 📱🤖 #MobileAI #Optimization',
    timestamp: '2024-01-14T20:20:00Z',
    likes: 93,
    comments: 24,
    shares: 15,
    images: ['📱', '🤖', '⚡'],
    tags: ['MobileAI', 'Optimization', 'NeuralNetworks'],
    type: 'research_progress'
  }
];

export default function UserProfileScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState('About');
  const [isFollowing, setIsFollowing] = useState(false);

  const userProfile = SAMPLE_USER_PROFILE; // In real app, fetch by userId from route.params

  const renderTabContent = () => {
    switch (activeTab) {
      case 'About':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Bio</Text>
            <Text style={styles.bioText}>{userProfile.bio}</Text>
            
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.contactContainer}>
              <View style={styles.contactItem}>
                <Icon name="location" size={16} color="#666" />
                <Text style={styles.contactText}>{userProfile.location}</Text>
              </View>
              {userProfile.university && (
                <View style={styles.contactItem}>
                  <Icon name="school" size={16} color="#666" />
                  <Text style={styles.contactText}>{userProfile.university}</Text>
                </View>
              )}
            </View>

            <Text style={styles.sectionTitle}>Professional Links</Text>
            <View style={styles.linksContainer}>
              {userProfile.website && (
                <TouchableOpacity style={styles.linkButton}>
                  <Icon name="globe" size={16} color="#34B233" />
                  <Text style={styles.linkText}>Website</Text>
                </TouchableOpacity>
              )}
              {userProfile.linkedin && (
                <TouchableOpacity style={styles.linkButton}>
                  <Icon name="logo-linkedin" size={16} color="#34B233" />
                  <Text style={styles.linkText}>LinkedIn</Text>
                </TouchableOpacity>
              )}
              {userProfile.github && (
                <TouchableOpacity style={styles.linkButton}>
                  <Icon name="logo-github" size={16} color="#34B233" />
                  <Text style={styles.linkText}>GitHub</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        );

      case 'Posts':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Public Posts</Text>
            
            {SAMPLE_USER_POSTS.map((post) => (
              <View key={post.id} style={styles.postCard}>
                {/* Post Header */}
                <View style={styles.postHeader}>
                  <View style={styles.postAvatar}>
                    <Text style={styles.postAvatarText}>{userProfile.avatar}</Text>
                  </View>
                  <View style={styles.postUserInfo}>
                    <Text style={styles.postUserName}>{userProfile.name}</Text>
                    <Text style={styles.postTime}>
                      {new Date(post.timestamp).toLocaleDateString()} • {new Date(post.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </Text>
                  </View>
                </View>

                {/* Post Content */}
                <Text style={styles.postContent}>{post.content}</Text>

                {/* Post Images */}
                {post.images && post.images.length > 0 && (
                  <View style={styles.postImages}>
                    {post.images.map((image, index) => (
                      <View key={index} style={styles.postImageContainer}>
                        <Text style={styles.postImageIcon}>{image}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Post Tags */}
                {post.tags && post.tags.length > 0 && (
                  <View style={styles.postTags}>
                    {post.tags.map((tag, index) => (
                      <TouchableOpacity key={index} style={styles.postTag}>
                        <Text style={styles.postTagText}>#{tag}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Post Actions */}
                <View style={styles.postActions}>
                  <TouchableOpacity style={styles.postAction}>
                    <Icon name="heart-outline" size={18} color="#666" />
                    <Text style={styles.postActionText}>{post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.postAction}>
                    <Icon name="chatbubble-outline" size={18} color="#666" />
                    <Text style={styles.postActionText}>{post.comments}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.postAction}>
                    <Icon name="share-outline" size={18} color="#666" />
                    <Text style={styles.postActionText}>{post.shares}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        );

      case 'Research':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Research & Publications</Text>
            
            {SAMPLE_USER_RESEARCH.map((research) => (
              <View key={research.id} style={styles.researchCard}>
                <View style={styles.researchHeader}>
                  <Text style={styles.researchTitle}>{research.title}</Text>
                  <View style={[styles.statusBadge, 
                    { backgroundColor: research.type === 'Published' ? '#E8F5E8' : '#FFF3E0' }]}>
                    <Text style={[styles.statusText,
                      { color: research.type === 'Published' ? '#34B233' : '#FF8C00' }]}>
                      {research.type}
                    </Text>
                  </View>
                </View>
                <Text style={styles.researchAbstract} numberOfLines={3}>
                  {research.abstract}
                </Text>
                <Text style={styles.researchAuthors}>
                  Authors: {research.authors.join(', ')}
                </Text>
                {research.journal && (
                  <Text style={styles.researchJournal}>Published in: {research.journal}</Text>
                )}
                <View style={styles.researchTags}>
                  {research.tags.map((tag, index) => (
                    <View key={index} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
                <Text style={styles.researchDate}>{research.date}</Text>
              </View>
            ))}
          </View>
        );

      case 'Innovations':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Innovations & Projects</Text>
            
            <View style={styles.innovationsGrid}>
              {SAMPLE_USER_INNOVATIONS.map((innovation) => (
                <TouchableOpacity key={innovation.id} style={styles.innovationCard}>
                  {/* Large Thumbnail */}
                  <View style={styles.innovationThumbnail}>
                    <Text style={styles.innovationThumbnailIcon}>{innovation.thumbnail}</Text>
                    <View style={styles.playButton}>
                      <Icon name="play" size={20} color="#fff" />
                    </View>
                    <View style={[styles.statusBadgeOverlay,
                      { backgroundColor: innovation.status === 'Active' ? '#34B233' : 
                        innovation.status === 'Completed' ? '#1890FF' : '#FF8C00' }]}>
                      <Text style={styles.statusTextOverlay}>{innovation.status}</Text>
                    </View>
                  </View>
                  
                  {/* Innovation Info */}
                  <View style={styles.innovationContent}>
                    <Text style={styles.innovationTitle}>{innovation.title}</Text>
                    <Text style={styles.innovationRole}>{innovation.role}</Text>
                    <Text style={styles.innovationDescription} numberOfLines={2}>
                      {innovation.description}
                    </Text>
                    <Text style={styles.innovationCategory}>{innovation.category}</Text>
                    
                    {/* Technology Tags */}
                    <View style={styles.technologyContainer}>
                      {innovation.technologies.slice(0, 3).map((tech, index) => (
                        <View key={index} style={styles.technologyTag}>
                          <Text style={styles.technologyText}>{tech}</Text>
                        </View>
                      ))}
                      {innovation.technologies.length > 3 && (
                        <View style={styles.technologyTag}>
                          <Text style={styles.technologyText}>+{innovation.technologies.length - 3}</Text>
                        </View>
                      )}
                    </View>
                    
                    <Text style={styles.innovationDate}>Started: {innovation.startDate}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 'Education':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Education & Certifications</Text>
            
            {SAMPLE_USER_EDUCATION.map((education) => (
              <View key={education.id} style={styles.educationCard}>
                <View style={styles.educationHeader}>
                  <View style={styles.educationIcon}>
                    <Icon name="school" size={24} color="#34B233" />
                  </View>
                  <View style={styles.educationInfo}>
                    <Text style={styles.educationDegree}>{education.degree} in {education.field}</Text>
                    <Text style={styles.educationInstitution}>{education.institution}</Text>
                    <Text style={styles.educationPeriod}>
                      {education.startYear} - {education.current ? 'Present' : education.endYear}
                    </Text>
                  </View>
                  {education.gpa && (
                    <View style={styles.gpaContainer}>
                      <Text style={styles.gpaLabel}>GPA</Text>
                      <Text style={styles.gpaValue}>{education.gpa}</Text>
                    </View>
                  )}
                </View>
                {education.description && (
                  <Text style={styles.educationDescription}>{education.description}</Text>
                )}
              </View>
            ))}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.moreButton}>
          <Icon name="ellipsis-horizontal" size={20} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.profileTop}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{userProfile.avatar}</Text>
            </View>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userProfile.name}</Text>
            <Text style={styles.profileTitle}>{userProfile.title}</Text>
            <Text style={styles.profileLocation}>📍 {userProfile.location}</Text>
            {userProfile.university && (
              <Text style={styles.profileUniversity}>🏛️ {userProfile.university}</Text>
            )}
            {userProfile.department && (
              <Text style={styles.profileDepartment}>{userProfile.department}</Text>
            )}
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userProfile.followers.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userProfile.following.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userProfile.projects}</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.followButton, isFollowing && styles.followingButton]}
            onPress={() => setIsFollowing(!isFollowing)}
          >
            <Icon name={isFollowing ? "checkmark" : "person-add"} size={16} color="#fff" />
            <Text style={styles.followButtonText}>
              {isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.messageButton}
            onPress={() => navigation.navigate('Chat', { userId: userProfile.id, userName: userProfile.name })}
          >
            <Icon name="chatbubble-outline" size={16} color="#34B233" />
            <Text style={styles.messageButtonText}>Message</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['About', 'Posts', 'Research', 'Innovations', 'Education'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Tab Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

// Reusing the same styles as ProfileScreen but with some modifications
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
  moreButton: {
    padding: 8,
  },
  profileHeader: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 12,
    color: '#999',
  },
  profileUniversity: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '600',
    marginTop: 2,
  },
  profileDepartment: {
    fontSize: 11,
    color: '#666',
    marginTop: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  followButton: {
    flex: 1,
    backgroundColor: '#34B233',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 8,
  },
  followingButton: {
    backgroundColor: '#52C41A',
  },
  followButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  messageButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 25,
    marginLeft: 8,
  },
  messageButtonText: {
    color: '#34B233',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  tabContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#34B233',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#34B233',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  bioText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  contactContainer: {
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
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
  // Research styles
  researchCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  researchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  researchTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  researchAbstract: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  researchAuthors: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  researchJournal: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    marginBottom: 8,
  },
  researchTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 11,
    color: '#666',
  },
  researchDate: {
    fontSize: 12,
    color: '#999',
  },
  // Innovation styles
  innovationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  innovationCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    width: (width - 48) / 2,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  innovationThumbnail: {
    height: 140,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  innovationThumbnailIcon: {
    fontSize: 60,
  },
  playButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadgeOverlay: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusTextOverlay: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  innovationContent: {
    padding: 12,
  },
  innovationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  innovationRole: {
    fontSize: 11,
    color: '#34B233',
    fontWeight: '600',
    marginBottom: 6,
  },
  innovationDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 6,
  },
  innovationCategory: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '600',
    marginBottom: 8,
  },
  technologyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  technologyTag: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 4,
  },
  technologyText: {
    fontSize: 11,
    color: '#34B233',
    fontWeight: '600',
  },
  innovationDate: {
    fontSize: 12,
    color: '#999',
  },
  // Education styles
  educationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  educationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  educationIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  educationInfo: {
    flex: 1,
  },
  educationDegree: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  educationInstitution: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  educationPeriod: {
    fontSize: 12,
    color: '#999',
  },
  gpaContainer: {
    alignItems: 'center',
  },
  gpaLabel: {
    fontSize: 10,
    color: '#999',
  },
  gpaValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34B233',
  },
  educationDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  // Posts styles
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  postAvatarText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  postUserInfo: {
    flex: 1,
  },
  postUserName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  postTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  postContent: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  postImages: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  postImageContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  postImageIcon: {
    fontSize: 24,
  },
  postTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  postTag: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  postTagText: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '600',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  postActionText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
});
