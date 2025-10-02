import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal, Dimensions, Linking } from 'react-native';
import type { ResearchItem } from './types';

interface ResearchTabProps {
  researchItems?: ResearchItem[];
  enableAdd?: boolean;
  navigation?: any;
  onAddPress?: () => void;
}

const FALLBACK_RESEARCH: ResearchItem[] = [
  {
    id: 'research-1',
    title: 'Fadlullah Idris Research',
    abstract:
      'Comprehensive research document by Fadlullah Idris covering innovative approaches and methodologies in the field of agricultural technology and drone applications.',
    author: 'Fadlullah Idris',
    date: 'October 2024',
    type: 'PDF',
    fileUrl: require('../../assets/fadlullah idris 2024-oct.pdf'),
    thumbnailUrl: undefined,
  },
  {
    id: 'research-2',
    title: 'Pachi Panda Research',
    abstract:
      'Detailed research paper by Pachi Panda exploring advanced techniques and insights in agricultural innovation and sustainable farming practices.',
    author: 'Pachi Panda',
    date: '2024',
    type: 'PDF',
    fileUrl: require('../../assets/pachi panda.pdf'),
    thumbnailUrl: undefined,
  },
];

export default function ResearchTab({ researchItems, enableAdd = false, navigation, onAddPress }: ResearchTabProps) {
  const items = researchItems && researchItems.length > 0 ? researchItems : FALLBACK_RESEARCH;

  const handleOpenDocument = useCallback((item: ResearchItem) => {
    if (navigation) {
      navigation.navigate('PDFViewer', {
        title: item.title,
        author: item.author,
        fileSource: item.fileUrl,
      });
    } else {
      console.log('Navigation not available');
    }
  }, [navigation]);

  const renderResearchCard = (item: ResearchItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => handleOpenDocument(item)}
    >
      <View style={styles.thumbnailWrapper}>
        {item.thumbnailUrl ? (
          <Image source={{ uri: item.thumbnailUrl }} style={styles.thumbnail} resizeMode="cover" />
        ) : (
          <View style={styles.thumbnailFallback}>
            <View style={styles.pdfIcon}>
              <Text style={styles.pdfIconText}>📄</Text>
            </View>
            <Text style={styles.thumbnailBadge}>{item.type}</Text>
            <Text style={styles.thumbnailFallbackText}>Tap to view</Text>
          </View>
        )}
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.cardAbstract} numberOfLines={3}>
          {item.abstract}
        </Text>
        <Text style={styles.cardMeta}>{item.author}</Text>
        <Text style={styles.cardDate}>{item.date}</Text>
        <View style={styles.cardFooter}>
          <View style={styles.cardTypePill}>
            <Text style={styles.cardType}>{item.type}</Text>
          </View>
          <View style={styles.cardAction}>
            <Text style={styles.cardLink}>View</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Research Papers</Text>
        {enableAdd && (
          <TouchableOpacity onPress={onAddPress}>
            <Text style={styles.addLink}>+ Upload Research</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.sectionSubtitle}>
        Detailed documentation and primary sources that back the innovation workstream.
        Tap any item to open the document.
      </Text>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {items.map(renderResearchCard)}
      </ScrollView>
    </View>
  );
}

const CARD_WIDTH = (Dimensions.get('window').width - 16 * 3) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 20,
  },
  addLink: {
    color: '#F97316',
    fontWeight: '600',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingBottom: 16,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  thumbnailWrapper: {
    height: CARD_WIDTH * 1.2,
    backgroundColor: '#F3F4F6',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  thumbnailFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    gap: 12,
  },
  pdfIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  pdfIconText: {
    fontSize: 24,
  },
  thumbnailBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#F97316',
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  thumbnailFallbackText: {
    fontSize: 13,
    textAlign: 'center',
    color: '#6B7280',
    fontWeight: '500',
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  cardAbstract: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 12,
    lineHeight: 18,
  },
  cardMeta: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTypePill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FFF7ED',
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F97316',
  },
  cardAction: {
    backgroundColor: '#F97316',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  cardLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
