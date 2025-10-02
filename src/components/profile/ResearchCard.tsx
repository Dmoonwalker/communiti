import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ResearchCardProps {
  research: any;
  onPress?: (research: any) => void;
  onEdit?: (research: any) => void;
  showActions?: boolean;
}

export default function ResearchCard({
  research,
  onPress,
  onEdit,
  showActions = false,
}: ResearchCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View style={styles.researchCard}>
      <TouchableOpacity 
        style={styles.researchHeader}
        onPress={toggleExpanded}
        activeOpacity={0.7}
      >
        <View style={styles.titleContainer}>
          <Icon name="document-text" size={20} color="#1890FF" />
          <Text style={styles.researchTitle}>{research.title}</Text>
        </View>
        <View style={styles.headerActions}>
          {showActions && onEdit && (
            <TouchableOpacity onPress={() => onEdit(research)}>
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
      </TouchableOpacity>

      {/* Summary View */}
      <View style={styles.summaryView}>
        {research.abstract && (
          <Text style={styles.researchAbstract} numberOfLines={2}>
            {research.abstract}
          </Text>
        )}

        <View style={styles.researchMeta}>
          {research.published_at && (
            <View style={styles.metaItem}>
              <Icon name="calendar-outline" size={14} color="#666" />
              <Text style={styles.metaText}>
                Published {new Date(research.published_at).toLocaleDateString()}
              </Text>
            </View>
          )}

          <View style={styles.publicBadge}>
            <Icon name="globe-outline" size={12} color="#34B233" />
            <Text style={styles.publicText}>Public</Text>
          </View>
        </View>
      </View>

      {/* Expanded View */}
      {isExpanded && (
        <View style={styles.expandedView}>
          {/* Authors */}
          {research.authors && research.authors.length > 0 && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Authors</Text>
              <Text style={styles.detailValue}>{research.authors.join(', ')}</Text>
            </View>
          )}

          {/* Keywords */}
          {research.keywords && research.keywords.length > 0 && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Keywords</Text>
              <View style={styles.keywordsContainer}>
                {research.keywords.map((keyword: string, index: number) => (
                  <View key={index} style={styles.keywordTag}>
                    <Text style={styles.keywordText}>{keyword}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Research Area */}
          {research.research_area && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Research Area</Text>
              <Text style={styles.detailValue}>{research.research_area}</Text>
            </View>
          )}

          {/* Status */}
          {research.status && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Status</Text>
              <View>
                <Text style={styles.statusText}>
                  {research.status.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
            </View>
          )}

          {/* DOI/URL */}
          {research.doi_url && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>DOI/URL</Text>
              <TouchableOpacity onPress={() => onPress?.(research)}>
                <Text style={styles.linkText}>{research.doi_url}</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Collaboration */}
          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Collaboration</Text>
            <View style={styles.collaborationInfo}>
              <Icon 
                name={research.collaboration_open ? "people" : "lock-closed"} 
                size={16} 
                color={research.collaboration_open ? "#34B233" : "#FF6B6B"} 
              />
              <Text style={styles.detailValue}>
                {research.collaboration_open ? 'Open to collaboration' : 'Closed for collaboration'}
              </Text>
            </View>
          </View>

          {/* Funding */}
          {research.funding_info && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Funding</Text>
              <Text style={styles.detailValue}>{research.funding_info}</Text>
            </View>
          )}

          {/* Full Abstract */}
          {research.abstract && (
            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>Abstract</Text>
              <Text style={styles.fullAbstract}>{research.abstract}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  researchCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  researchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  researchTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  researchAbstract: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  researchMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  publicBadge: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  publicText: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '500',
    marginLeft: 4,
  },
  expandButton: {
    padding: 4,
  },
  summaryView: {
    paddingTop: 8,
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
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  keywordTag: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  keywordText: {
    fontSize: 12,
    color: '#34B233',
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  status_published: {
    backgroundColor: '#E8F5E8',
  },
  status_under_review: {
    backgroundColor: '#FFF3CD',
  },
  status_preprint: {
    backgroundColor: '#D1ECF1',
  },
  status_draft: {
    backgroundColor: '#F8D7DA',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  linkText: {
    fontSize: 14,
    color: '#1890FF',
    textDecorationLine: 'underline',
  },
  collaborationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fullAbstract: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
});

