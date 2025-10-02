import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

interface PrototypeDetail {
  id: string;
  title: string;
  description: string;
  images: string[];
  specifications: {
    label: string;
    value: string;
  }[];
  features: string[];
  status: string;
  createdDate: string;
  version: string;
}

const SAMPLE_PROTOTYPE: PrototypeDetail = {
  id: '1',
  title: 'Vertical Farm Module V1',
  description: 'Initial prototype of a single-stack hydroponic unit designed for urban environments. This module demonstrates the core concept of vertical farming with automated nutrient delivery and climate control systems.',
  images: [
    'https://via.placeholder.com/400x300/34B233/FFFFFF?text=Prototype+Front+View',
    'https://via.placeholder.com/400x300/FF9900/FFFFFF?text=Internal+Structure',
    'https://via.placeholder.com/400x300/9C27B0/FFFFFF?text=Control+Panel',
    'https://via.placeholder.com/400x300/2196F3/FFFFFF?text=Plant+Growth+Test'
  ],
  specifications: [
    { label: 'Dimensions', value: '2m x 1m x 3m' },
    { label: 'Capacity', value: '24 plant slots' },
    { label: 'Power Consumption', value: '150W average' },
    { label: 'Water Usage', value: '5L per day' },
    { label: 'Material', value: 'Stainless steel frame' },
    { label: 'Weight', value: '45kg' }
  ],
  features: [
    'Automated nutrient delivery system',
    'LED grow lights with spectrum control',
    'Climate monitoring sensors',
    'Water recycling mechanism',
    'Mobile app integration',
    'Modular design for scalability'
  ],
  status: 'Testing Phase',
  createdDate: '2024-01-15',
  version: 'v1.2'
};

export default function PrototypeDetailScreen({ navigation, route }: any) {
  const { prototypeId } = route.params || { prototypeId: '1' };
  const prototype = SAMPLE_PROTOTYPE; // In real app, fetch by ID

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prototype Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Title and Status */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{prototype.title}</Text>
          <View style={styles.statusContainer}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{prototype.status}</Text>
            </View>
            <Text style={styles.version}>Version {prototype.version}</Text>
          </View>
        </View>

        {/* Image Gallery */}
        <View style={styles.imageSection}>
          <Text style={styles.sectionTitle}>Images</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
            {prototype.images.map((image, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.prototypeImage} />
                <Text style={styles.imageLabel}>Image {index + 1}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{prototype.description}</Text>
        </View>

        {/* Specifications */}
        <View style={styles.specsSection}>
          <Text style={styles.sectionTitle}>Specifications</Text>
          <View style={styles.specsGrid}>
            {prototype.specifications.map((spec, index) => (
              <View key={index} style={styles.specItem}>
                <Text style={styles.specLabel}>{spec.label}</Text>
                <Text style={styles.specValue}>{spec.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          {prototype.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Icon name="checkmark-circle" size={16} color="#34B233" style={styles.featureIcon} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Metadata */}
        <View style={styles.metadataSection}>
          <View style={styles.metadataItem}>
            <Icon name="calendar-outline" size={16} color="#666" />
            <Text style={styles.metadataText}>Created: {prototype.createdDate}</Text>
          </View>
          <View style={styles.metadataItem}>
            <Icon name="code-outline" size={16} color="#666" />
            <Text style={styles.metadataText}>Version: {prototype.version}</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  titleSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    backgroundColor: '#FF9900',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  version: {
    fontSize: 14,
    color: '#666',
  },
  imageSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  imageScroll: {
    flexDirection: 'row',
  },
  imageContainer: {
    marginRight: 12,
    alignItems: 'center',
  },
  prototypeImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  imageLabel: {
    fontSize: 12,
    color: '#666',
  },
  descriptionSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  specsSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  specItem: {
    width: '48%',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  specLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  specValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  featuresSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureIcon: {
    marginRight: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  metadataSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 20,
  },
  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metadataText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
});
