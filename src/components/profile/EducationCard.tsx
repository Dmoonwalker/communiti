import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface EducationCardProps {
  education: any;
  onEdit?: (education: any) => void;
  showActions?: boolean;
}

export default function EducationCard({
  education,
  onEdit,
  showActions = false,
}: EducationCardProps) {
  const getPeriodText = () => {
    const start = education.start_year;
    const end = education.end_year || 'Present';
    return `${start} - ${end}`;
  };

  return (
    <View style={styles.educationCard}>
      <View style={styles.educationHeader}>
        <View style={styles.institutionContainer}>
          <Icon name="school" size={20} color="#34B233" />
          <Text style={styles.institutionName}>{education.institution}</Text>
        </View>
        {showActions && onEdit && (
          <TouchableOpacity onPress={() => onEdit(education)}>
            <Icon name="create-outline" size={16} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {education.degree && (
        <Text style={styles.degreeText}>{education.degree}</Text>
      )}

      {education.field_of_study && (
        <Text style={styles.fieldText}>{education.field_of_study}</Text>
      )}

      <Text style={styles.periodText}>{getPeriodText()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  educationCard: {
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
  educationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  institutionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  institutionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  degreeText: {
    fontSize: 16,
    color: '#34B233',
    fontWeight: '600',
    marginBottom: 4,
  },
  fieldText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  periodText: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
});

