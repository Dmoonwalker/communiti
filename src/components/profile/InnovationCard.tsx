import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface InnovationCardProps {
  innovation: any;
  onPress?: (innovation: any) => void;
  onEdit?: (innovation: any) => void;
  showActions?: boolean;
}

export default function InnovationCard({
  innovation,
  onPress,
  onEdit,
  showActions = false,
}: InnovationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'idea': return '#FF8C00';
      case 'prototype': return '#1890FF';
      case 'mvp': return '#34B233';
      case 'launched': return '#722ED1';
      default: return '#666';
    }
  };

  const getStageBgColor = (stage: string) => {
    switch (stage) {
      case 'idea': return '#FFF3E0';
      case 'prototype': return '#E6F7FF';
      case 'mvp': return '#E8F5E8';
      case 'launched': return '#F9F0FF';
      default: return '#F5F5F5';
    }
  };

  const getFundingColor = (status: string) => {
    switch (status) {
      case 'seeking': return '#FF8C00';
      case 'funded': return '#34B233';
      case 'self_funded': return '#1890FF';
      case 'not_seeking': return '#666';
      default: return '#666';
    }
  };

  return (
    <View style={styles.innovationCard}>
      <TouchableOpacity 
        style={styles.innovationHeader}
        onPress={toggleExpanded}
        activeOpacity={0.7}
      >
        {/* Innovation Image/Thumbnail */}
        {innovation.media_urls && innovation.media_urls[0] && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: innovation.media_urls[0] }} style={styles.innovationImage} />
            {innovation.pitch_video_url && (
              <View style={styles.playButton}>
                <Icon name="play" size={16} color="#fff" />
              </View>
            )}
          </View>
        )}

        <View style={styles.innovationContent}>
          <View style={styles.titleRow}>
            <Text style={styles.innovationTitle}>{innovation.title}</Text>
            <View style={styles.headerActions}>
              {showActions && onEdit && (
                <TouchableOpacity onPress={() => onEdit(innovation)}>
                  <Icon name="create-outline" size={16} color="#666" />
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={toggleExpanded} style={styles.expandButton}>
                <Icon 
                  name={isExpanded ? "chevron-up" : "chevron-down"} 
                  size={16} 
                  color="#666" 
                />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.innovationDescription} numberOfLines={2}>
            {innovation.description}
          </Text>

          <View style={styles.innovationMeta}>
            <View style={styles.metaItem}>
              <Icon name="cube-outline" size={14} color="#666" />
              <Text style={styles.metaText}>v{innovation.version || '1.0'}</Text>
            </View>

            {innovation.stage && (
              <View style={[
                styles.stageBadge,
                { backgroundColor: getStageBgColor(innovation.stage) }
              ]}>
                <Text style={[
                  styles.stageText,
                  { color: getStageColor(innovation.stage) }
                ]}>
                  {innovation.stage.toUpperCase()}
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.innovationDate}>
            Created {new Date(innovation.created_at).toLocaleDateString()}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Expanded View */}
      {isExpanded && (
        <View style={styles.expandedView}>
          {/* Category */}
          {innovation.category && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Category</Text>
              <Text style={styles.detailValue}>{innovation.category}</Text>
            </View>
          )}

          {/* Problem Solved */}
          {innovation.problem_solved && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Problem Solved</Text>
              <Text style={styles.detailValue}>{innovation.problem_solved}</Text>
            </View>
          )}

          {/* Solution */}
          {innovation.solution && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Solution</Text>
              <Text style={styles.detailValue}>{innovation.solution}</Text>
            </View>
          )}

          {/* Target Market */}
          {innovation.target_market && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Target Market</Text>
              <Text style={styles.detailValue}>{innovation.target_market}</Text>
            </View>
          )}

          {/* Technologies Used */}
          {innovation.technologies_used && innovation.technologies_used.length > 0 && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Technologies</Text>
              <View style={styles.techContainer}>
                {innovation.technologies_used.map((tech: string, index: number) => (
                  <View key={index} style={styles.techTag}>
                    <Text style={styles.techText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Team Info */}
          {innovation.team_info && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Team</Text>
              <Text style={styles.detailValue}>{JSON.stringify(innovation.team_info)}</Text>
            </View>
          )}

          {/* Links */}
          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Links</Text>
            <View style={styles.linksContainer}>
              {innovation.website_url && (
                <TouchableOpacity style={styles.linkButton}>
                  <Icon name="globe" size={16} color="#1890FF" />
                  <Text style={styles.linkText}>Website</Text>
                </TouchableOpacity>
              )}
              {innovation.github_url && (
                <TouchableOpacity style={styles.linkButton}>
                  <Icon name="logo-github" size={16} color="#333" />
                  <Text style={styles.linkText}>GitHub</Text>
                </TouchableOpacity>
              )}
              {innovation.app_store_url && (
                <TouchableOpacity style={styles.linkButton}>
                  <Icon name="storefront" size={16} color="#34B233" />
                  <Text style={styles.linkText}>App Store</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Funding Status */}
          {innovation.funding_status && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Funding Status</Text>
              <View style={styles.fundingInfo}>
                <Icon 
                  name="cash" 
                  size={16} 
                  color={getFundingColor(innovation.funding_status)} 
                />
                <Text style={[styles.detailValue, { color: getFundingColor(innovation.funding_status) }]}>
                  {innovation.funding_status.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
            </View>
          )}

          {/* IP Status */}
          {innovation.ip_status && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>IP Status</Text>
              <View style={styles.ipInfo}>
                <Icon 
                  name={innovation.ip_status === 'open_source' ? "code-slash" : "shield-checkmark"} 
                  size={16} 
                  color="#666" 
                />
                <Text style={styles.detailValue}>
                  {innovation.ip_status.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
            </View>
          )}

          {/* Expert Reviews - Show when under evaluation */}
          {(innovation.stage === 'prototype' || innovation.stage === 'mvp') && innovation.expert_reviews && innovation.expert_reviews.length > 0 && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Expert Reviews</Text>
              {innovation.expert_reviews.map((review: any, index: number) => (
                <View key={index} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.expertInfo}>
                      <Icon name="person-circle" size={20} color="#1890FF" />
                      <View style={styles.expertDetails}>
                        <Text style={styles.expertName}>{review.expert_name || 'Anonymous Expert'}</Text>
                        <Text style={styles.expertTitle}>{review.expert_title || 'Innovation Expert'}</Text>
                      </View>
                    </View>
                    <View style={styles.reviewRating}>
                      <Text style={styles.ratingText}>{review.rating}/10</Text>
                      <Icon name="star" size={16} color="#FFD700" />
                    </View>
                  </View>
                  
                  {review.comments && (
                    <Text style={styles.reviewComments}>{review.comments}</Text>
                  )}
                  
                  <View style={styles.reviewMeta}>
                    <Text style={styles.reviewDate}>
                      {new Date(review.reviewed_at).toLocaleDateString()}
                    </Text>
                    {review.recommendation && (
                      <View style={[styles.recommendationBadge, (styles as any)[`rec_${review.recommendation}`]]}>
                        <Text style={styles.recommendationText}>
                          {review.recommendation.toUpperCase()}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Full Description */}
          {innovation.description && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Full Description</Text>
              <Text style={styles.fullDescription}>{innovation.description}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  innovationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 120,
    backgroundColor: '#F0F0F0',
  },
  innovationImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -15 }, { translateY: -15 }],
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innovationContent: {
    padding: 16,
  },
  innovationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  innovationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  innovationDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  innovationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  innovationDate: {
    fontSize: 12,
    color: '#999',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expandButton: {
    padding: 4,
    marginLeft: 8,
  },
  stageBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stageText: {
    fontSize: 12,
    fontWeight: '500',
  },
  expandedView: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  detailSection: {
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  techTag: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  techText: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '500',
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
    fontSize: 12,
    color: '#1890FF',
    fontWeight: '500',
    marginLeft: 4,
  },
  fundingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ipInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fullDescription: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  reviewCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#1890FF',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  expertInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  expertDetails: {
    marginLeft: 8,
  },
  expertName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  expertTitle: {
    fontSize: 12,
    color: '#666',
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
  reviewComments: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 8,
  },
  reviewMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewDate: {
    fontSize: 12,
    color: '#666',
  },
  recommendationBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rec_accept: {
    backgroundColor: '#E8F5E8',
  },
  rec_reject: {
    backgroundColor: '#F8D7DA',
  },
  rec_revise: {
    backgroundColor: '#FFF3CD',
  },
  recommendationText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
