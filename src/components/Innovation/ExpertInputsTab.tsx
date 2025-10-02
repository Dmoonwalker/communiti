import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ExpertReview {
  id: string;
  expert_name: string;
  expert_title: string;
  expert_company: string;
  rating: number;
  comments: string;
  recommendation: 'accept' | 'reject' | 'revise';
  reviewed_at: string;
  category: 'technical' | 'business' | 'market' | 'funding';
}

interface ExpertInput {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  type: 'review' | 'proposal' | 'mentorship' | 'agreement';
  reviews?: ExpertReview[];
}

interface ExpertInputsTabProps {
  expertInputs: ExpertInput[];
}

export default function ExpertInputsTab({ expertInputs }: ExpertInputsTabProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'review': return 'star';
      case 'proposal': return 'cash';
      case 'mentorship': return 'school';
      case 'agreement': return 'document-text';
      default: return 'help-circle';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'review': return '#1890FF';
      case 'proposal': return '#34B233';
      case 'mentorship': return '#722ED1';
      case 'agreement': return '#FF8C00';
      default: return '#666';
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'accept': return '#34B233';
      case 'reject': return '#FF6B6B';
      case 'revise': return '#FF8C00';
      default: return '#666';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'technical': return '#1890FF';
      case 'business': return '#34B233';
      case 'market': return '#722ED1';
      case 'funding': return '#FF8C00';
      default: return '#666';
    }
  };

  return (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Expert Inputs & Reviews</Text>
      
      {/* Dedicated Reviews Section */}
      <View style={styles.reviewsSection}>
        <Text style={styles.subsectionTitle}>Industry Expert Reviews & Evaluations</Text>
        <Text style={styles.subsectionSubtitle}>Detailed feedback from industry professionals</Text>
        
        {expertInputs.filter(input => input.type === 'review').map((input) => (
          <View key={input.id} style={styles.reviewItem}>
            <View style={styles.reviewItemHeader}>
              <View style={styles.reviewItemIcon}>
                <Icon name="star" size={20} color="#1890FF" />
              </View>
              <View style={styles.reviewItemContent}>
                <Text style={styles.reviewItemTitle}>{input.title}</Text>
                <Text style={styles.reviewItemSubtitle}>{input.subtitle}</Text>
                <Text style={styles.reviewItemDate}>{input.date}</Text>
              </View>
              <TouchableOpacity 
                onPress={() => toggleExpanded(input.id)}
                
              >
                <Icon 
                  name={expandedItems.has(input.id) ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color="#666" 
                />
              </TouchableOpacity>
            </View>

            {/* Expanded Reviews */}
            {expandedItems.has(input.id) && input.reviews && input.reviews.length > 0 && (
              <View style={styles.reviewsContainer}>
                <Text style={styles.reviewsTitle}>Expert Evaluations</Text>
                {input.reviews.map((review) => (
                  <View key={review.id} style={styles.reviewCard}>
                    <View style={styles.reviewHeader}>
                      <View style={styles.expertInfo}>
                        <Icon name="person-circle" size={24} color="#1890FF" />
                        <View style={styles.expertDetails}>
                          <Text style={styles.expertName}>{review.expert_name}</Text>
                          <Text style={styles.expertTitle}>{review.expert_title}</Text>
                          <Text style={styles.expertCompany}>{review.expert_company}</Text>
                        </View>
                      </View>
                      <View style={styles.reviewRating}>
                        <Text style={styles.ratingText}>{review.rating}/10</Text>
                        <Icon name="star" size={16} color="#FFD700" />
                      </View>
                    </View>
                    
                    <View style={styles.reviewMeta}>
                      <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(review.category) + '20' }]}>
                        <Text style={[styles.categoryText, { color: getCategoryColor(review.category) }]}>
                          {review.category.toUpperCase()}
                        </Text>
                      </View>
                      <View style={[styles.recommendationBadge, { backgroundColor: getRecommendationColor(review.recommendation) + '20' }]}>
                        <Text style={[styles.recommendationText, { color: getRecommendationColor(review.recommendation) }]}>
                          {review.recommendation.toUpperCase()}
                        </Text>
                      </View>
                    </View>
                    
                    <Text style={styles.reviewComments}>{review.comments}</Text>
                    
                    <Text style={styles.reviewDate}>
                      Evaluated on {new Date(review.reviewed_at).toLocaleDateString()}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}
      </View>

      {/* Other Expert Inputs */}
      <View style={styles.otherInputsSection}>
        <Text style={styles.subsectionTitle}>Other Expert Inputs</Text>
        {expertInputs.filter(input => input.type !== 'review').map((input) => (
          <View key={input.id} style={styles.expertItem}>
          <TouchableOpacity 
            style={styles.expertHeader}
            onPress={() => toggleExpanded(input.id)}
            activeOpacity={0.7}
          >
            <View style={styles.expertHeaderLeft}>
              <View style={[styles.typeIcon, { backgroundColor: getTypeColor(input.type) + '20' }]}>
                <Icon name={getTypeIcon(input.type)} size={20} color={getTypeColor(input.type)} />
              </View>
              <View style={styles.expertHeaderText}>
                <Text style={styles.expertTitle}>{input.title}</Text>
                <Text style={styles.expertSubtitle}>{input.subtitle}</Text>
                <Text style={styles.expertDate}>{input.date}</Text>
              </View>
            </View>
            <Icon 
              name={expandedItems.has(input.id) ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#666" 
            />
          </TouchableOpacity>

          {/* Expanded Reviews */}
          {expandedItems.has(input.id) && input.reviews && input.reviews.length > 0 && (
            <View style={styles.reviewsContainer}>
              <Text style={styles.reviewsTitle}>Expert Reviews</Text>
              {input.reviews.map((review) => (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.expertInfo}>
                      <Icon name="person-circle" size={24} color="#1890FF" />
                      <View style={styles.expertDetails}>
                        <Text style={styles.expertName}>{review.expert_name}</Text>
                        <Text style={styles.expertTitle}>{review.expert_title}</Text>
                        <Text style={styles.expertCompany}>{review.expert_company}</Text>
                      </View>
                    </View>
                    <View style={styles.reviewRating}>
                      <Text style={styles.ratingText}>{review.rating}/10</Text>
                      <Icon name="star" size={16} color="#FFD700" />
                    </View>
                  </View>
                  
                  <View style={styles.reviewMeta}>
                    <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(review.category) + '20' }]}>
                      <Text style={[styles.categoryText, { color: getCategoryColor(review.category) }]}>
                        {review.category.toUpperCase()}
                      </Text>
                    </View>
                    <View style={[styles.recommendationBadge, { backgroundColor: getRecommendationColor(review.recommendation) + '20' }]}>
                      <Text style={[styles.recommendationText, { color: getRecommendationColor(review.recommendation) }]}>
                        {review.recommendation.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  
                  <Text style={styles.reviewComments}>{review.comments}</Text>
                  
                  <Text style={styles.reviewDate}>
                    Reviewed on {new Date(review.reviewed_at).toLocaleDateString()}
                  </Text>
                </View>
              ))}
            </View>
          )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  expertItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  expertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  expertHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  expertHeaderText: {
    flex: 1,
  },
  expertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  expertSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  expertDate: {
    fontSize: 12,
    color: '#999',
  },
  reviewsContainer: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  reviewsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
    paddingHorizontal: 16,
    textTransform: 'uppercase',
  },
  reviewCard: {
    backgroundColor: '#F8F9FA',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#1890FF',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  expertInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  expertDetails: {
    marginLeft: 12,
    flex: 1,
  },
  expertName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  expertCompany: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginRight: 4,
  },
  reviewMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  recommendationBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  recommendationText: {
    fontSize: 12,
    fontWeight: '600',
  },
  reviewComments: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  reviewsSection: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1890FF',
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subsectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  reviewItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  reviewItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  reviewItemIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E6F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  reviewItemContent: {
    flex: 1,
  },
  reviewItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reviewItemSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  reviewItemDate: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  otherInputsSection: {
    marginTop: 8,
  },
});
