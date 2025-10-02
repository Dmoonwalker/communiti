import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import type { SvgProps } from 'react-native-svg';

import ResearcherIllustration from '../../assets/researcher.svg';
import ExpertIllustration from '../../assets/expert.svg';
import ArtisanIllustration from '../../assets/artisan.svg';

const ROLE_DATA = [
  {
    id: 'researcher',
    title: 'Researcher',
    description:
      'Conducting in-depth analysis to identify emerging trends and opportunities in the agro-tech sector. You are responsible for developing comprehensive reports and data-driven insights to inform product development and strategic business decisions. Your work involves extensive literature reviews, fieldwork, and collaboration with cross-functional teams to ensure our solutions are innovative and backed by robust research.',
    Illustration: ResearcherIllustration,
  },
  {
    id: 'artisan',
    title: 'Artisan',
    description:
      'You transform raw materials into one-of-a-kind creations with your own two hands, meticulously blending traditional techniques with your unique artistic vision. You are an expert in your craft, ensuring every piece is created with the highest attention to quality and detail. Your work is a tangible expression of skill and patience, resulting in bespoke goods that are both beautiful and functional. Ultimately, you create not just objects, but lasting works of art that tell a story.',
    Illustration: ArtisanIllustration,
  },
  {
    id: 'expert',
    title: 'Expert',
    description:
      'You apply years of hands-on experience and specialized knowledge to solve the most complex challenges in your field. You provide essential guidance and strategic insights, drawing upon a deep understanding of best practices, emerging trends, and nuanced industry data. Your judgment and expertise are what others rely on to innovate, navigate risk, and achieve success.',
    Illustration: ExpertIllustration,
  },
];

interface RoleItem {
  id: string;
  title: string;
  description: string;
  Illustration: React.FC<SvgProps>;
}

export default function SelectRoleScreen({ navigation, route }: any) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(ROLE_DATA[0]?.id ?? null);
  const { width } = useWindowDimensions();

  const contentHorizontalPadding = 24;
  const project = route?.params?.project;

  const handleSelectRole = () => {
    if (!selectedRoleId) {
      return;
    }

    const role = ROLE_DATA.find(item => item.id === selectedRoleId);
    if (role) {
      navigation.navigate('ContractAcceptance', { roleId: role.id, project });
    }
  };

  const renderRoleSection = (role: RoleItem): React.ReactElement => {
    const IllustrationComponent = role.Illustration;
    const isSelected = role.id === selectedRoleId;
    const illustrationWidth = Math.min(width - contentHorizontalPadding * 2, 600);

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.roleSection, isSelected && styles.sectionSelected]}
        onPress={() => setSelectedRoleId(role.id)}
      >
        <View style={styles.illustrationWrapper}>
          <IllustrationComponent
            width={illustrationWidth}
            height={illustrationWidth * 0.75}
            preserveAspectRatio="xMidYMid meet"
          />
        </View>
        <Text style={styles.roleTitle}>{role.title}</Text>
        <Text style={styles.roleDescription}>{role.description}</Text>
      </TouchableOpacity>
    );
  };

  const renderRoleItem = ({ item }: { item: RoleItem }) => (
    <View style={[styles.slide, { width }]}> 
      <View style={[styles.slideContent, { paddingHorizontal: contentHorizontalPadding }]}>
        {renderRoleSection(item)}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={22} color="#F97316" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>What role would you like to join</Text>
      </View>

      <FlatList<RoleItem>
        data={ROLE_DATA}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={event => {
          const offsetX = event.nativeEvent.contentOffset.x;
          const newIndex = Math.round(offsetX / event.nativeEvent.layoutMeasurement.width);
          if (newIndex !== activeIndex) {
            setActiveIndex(newIndex);
          }
        }}
        renderItem={renderRoleItem}
        contentContainerStyle={styles.carouselContent}
        style={styles.carousel}
        extraData={selectedRoleId}
      />

      <View style={styles.dotsContainer}>
        {ROLE_DATA.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.dotActive]}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.ctaButton} onPress={handleSelectRole} activeOpacity={0.9}>
        <Text style={styles.ctaText}>Select this role</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    marginRight: 12,
    padding: 6,
  },
  headerTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  carouselContent: {
    paddingTop: 32,
    paddingBottom: 0,
  },
  carousel: {
    flexGrow: 0,
  },
  slide: {
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  slideContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  roleSection: {
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: 0,
  },
  illustrationWrapper: {
    alignSelf: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  roleTitle: {
    marginTop: 0,
    fontSize: 29,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  roleDescription: {
    fontSize: 16,
    lineHeight: 22,
    color: 'black',
    marginEnd: 100,
    marginBottom: 12,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
  },
  dotActive: {
    width: 12,
    backgroundColor: '#F97316',
  },
  ctaButton: {
    alignSelf: 'center',
    marginTop: 12,
    paddingHorizontal: 52,
    backgroundColor: '#F97316',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
