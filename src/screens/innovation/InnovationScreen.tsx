import React, { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ImageBackground,
  Modal,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import Video from 'react-native-video';
import ResearchTab from '../../components/Innovation/ResearchTab';

const tabs = ['Overview', 'Research', 'Prototypes', 'Expert', 'Ledger', 'Contracts'];

const DUMMY_PROJECT = {
  title: 'Agricultural Drone',
  owner: 'Dr Joseph Jerammi',
  status: 'In Progress',
  heroImage: require('../../assets/project-cover-1.png'),
  avatar: require('../../assets/profile.png'),
  pitchVideo: require('../../assets/pitch-1.mp4'),
  pitchThumbnail: require('../../assets/project-cover.png'),
  pitch:
    'Our agro-drone system transforms farming with AI-driven insights, enabling precise crop management to boost yields and sustainability. This technology paves the way for a more sustainable future in agriculture.',
  problem:
    'Without drones, farmers face challenges in efficiently monitoring large fields for crop health, pests, and diseases, and applying pesticides or fertilizers with the precision needed to reduce waste and chemical runoff.',
  solution:
    'Our Agri-Drone System uses scout drones with AI to pinpoint crop health issues and create precise “prescription maps.” Application drones then use these maps to apply treatments only where needed, cutting waste and increasing efficiency.',
  impact:
    'This technology’s impact is twofold: it significantly boosts agricultural efficiency and yields through precision farming, while also reducing environmental impact by minimizing the wasteful use of chemicals and pesticides.',
};

export default function InnovationScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [showVideoModal, setShowVideoModal] = useState(false);

  const overviewSections = useMemo(
    () => [
      { label: 'Pitch', content: DUMMY_PROJECT.pitch },
      { label: 'Problem', content: DUMMY_PROJECT.problem },
      { label: 'Solution', content: DUMMY_PROJECT.solution },
      { label: 'Impact', content: DUMMY_PROJECT.impact },
    ],
    [],
  );

  const renderTabs = () => (
    <View style={styles.tabBar}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab}
          style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
          onPress={() => setActiveTab(tab)}
        >
          <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderOverviewContent = () => (
    <View style={styles.sectionContainer}>const DUMMY_FILES = undefined;
      <View style={styles.textSection}>
        <Text style={styles.sectionHeading}>Pitch video</Text>
        <View style={styles.pitchVideoBlock}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setShowVideoModal(true)}
          >
            <ImageBackground
              source={DUMMY_PROJECT.pitchThumbnail}
              style={styles.videoPreview}
              imageStyle={styles.videoPreviewImage}
            >
              <View style={styles.playButton}>
                <Icon name="play" size={26} color="#F97316" />
              </View>
            </ImageBackground>
          </TouchableOpacity>
        </View>
      </View>

      {overviewSections.map(section => (
        <View key={section.label} style={styles.textSection}>
          <Text style={styles.sectionHeading}>{section.label}</Text>
          <Text style={styles.sectionBody}>{section.content}</Text>
        </View>
      ))}
    </View>
  );

  const renderPlaceholder = () => (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderText}>Content coming soon.</Text>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return renderOverviewContent();
      case 'Research':
      return <ResearchTab />;
      default:
        return renderPlaceholder();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrapper}>
          <ImageBackground
            source={DUMMY_PROJECT.heroImage}
            style={styles.heroImage}
            imageStyle={styles.heroImageContent}
          >
            <TouchableOpacity style={styles.heroBackButton} onPress={() => navigation.goBack()}>
              <Icon name="chevron-back" size={22} color="#F97316" />
            </TouchableOpacity>
          </ImageBackground>
        </View>

        <View style={styles.contentWrapper}>
          {renderTabs()}

          <View style={styles.projectHeader}>
            <View style={styles.avatarWrapper}>
              <Image source={DUMMY_PROJECT.avatar} style={styles.avatar} />
            </View>
            <View style={styles.projectInfo}>
              <Text style={styles.projectTitle}>{DUMMY_PROJECT.title}</Text>
              <Text style={styles.ownerText}>{DUMMY_PROJECT.owner}</Text>
            </View>
          </View>

          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>Status :</Text>
            <View style={styles.statusPill}>
              <Text style={styles.statusValue}>{DUMMY_PROJECT.status}</Text>
            </View>
          </View>

          {renderContent()}
        </View>
      </ScrollView>

      <View style={styles.ctaContainer}>
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate('SelectRole', {
              project: {
                title: DUMMY_PROJECT.title,
                author: DUMMY_PROJECT.owner,
                status: DUMMY_PROJECT.status,
                completionDate: 'October 26, 2025',
              },
            })
          }
        >
          <Text style={styles.ctaButtonText}>Join Project</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showVideoModal}
        animationType="fade"
        onRequestClose={() => setShowVideoModal(false)}
        transparent
      >
        <View style={styles.modalBackdrop}>
          <RNSafeAreaView style={styles.modalContent}>
            <Video
              source={DUMMY_PROJECT.pitchVideo}
              style={styles.fullscreenVideo}
              resizeMode="contain"
              controls
            />
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowVideoModal(false)}
            >
              <Icon name="close" size={26} color="#FFFFFF" />
            </TouchableOpacity>
          </RNSafeAreaView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 140,
  },
  heroWrapper: {
    height: 220,
  },
  heroImage: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  heroImageContent: {
    resizeMode: 'cover',
  },
  heroBackButton: {
    marginTop: 16,
    marginLeft: 16,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.24)',
  },
  contentWrapper: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#F97316',
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'center'
  },
  projectInfo: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 25,
    fontWeight: '700',
    color: '#1F2937',
  },
  ownerText: {
    marginTop: 6,
    fontSize: 12,
    color: '#6B7280',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
  statusPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    minWidth: 90,
    alignItems: 'center',
  },
  statusValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B45309',
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginTop: 12,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#F97316',
  },
  tabText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#111827',
  },
  sectionContainer: {
    marginTop: 12,
    paddingBottom: 32,
  },
  pitchVideoBlock: {
    borderRadius: 14,
    overflow: 'hidden',
    height: 190,
  },
  videoPreview: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPreviewImage: {
    resizeMode: 'cover',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00000055',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  textSection: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F97316',
  },
  sectionBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5563',
    marginTop: 6,
  },
  placeholderContainer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  placeholderText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  ctaContainer: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  ctaButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenVideo: {
    width: '100%',
    height: '100%',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 24,
    right: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});