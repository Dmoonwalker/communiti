import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

interface ContractAcceptanceScreenProps {
  navigation: any;
  route: any;
}

export default function ContractAcceptanceScreen({ navigation, route }: ContractAcceptanceScreenProps) {
  const selectedRoleId = route?.params?.roleId ?? null;

  const projectMeta = useMemo(
    () =>
      route?.params?.project ?? {
        title: 'Agricultural Drone',
        author: 'Dr Joseph Feranmi',
        status: 'In Progress',
        completionDate: 'October 26, 2025',
        contributors: [
          require('../../assets/profile.png'),
          require('../../assets/profile.png'),
          require('../../assets/profile.png'),
        ],
        additionalMembers: 5,
      },
    [route?.params?.project],
  );

  const [isAccepting, setIsAccepting] = useState(false);
  const [hasReadTerms, setHasReadTerms] = useState(false);

  const handleAcceptContract = async () => {
    if (!hasReadTerms) {
      Alert.alert('Error', 'Please confirm that you have read and understood the terms');
      return;
    }

    Alert.alert(
      'Accept Contract',
      'Are you sure you want to accept this contract? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Accept', 
          style: 'destructive',
          onPress: () => {
            setIsAccepting(true);
            
            // Simulate contract acceptance
            setTimeout(() => {
              setIsAccepting(false);
              Alert.alert('Success', 'Contract accepted successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() }
              ]);
            }, 1000);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#F97316" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contract Agreement</Text>
        <View style={styles.roleBadge}>
          <Icon name="briefcase" size={16} color="#F97316" />
          <Text style={styles.roleBadgeText}>{selectedRoleId ? selectedRoleId : 'Role Pending'}</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.summarySection}>
          <View style={styles.summaryHeader}>
            <Image
              source={projectMeta.contributors?.[0] ?? require('../../assets/profile.png')}
              style={styles.summaryAvatar}
            />
            <View style={styles.summaryInfo}>
              <Text style={styles.summaryTitle}>{projectMeta.title}</Text>
              <Text style={styles.summarySubtitle}>Author: {projectMeta.author}</Text>
            </View>
          </View>

          <View style={styles.summaryMetaRow}>
            <View>
              <Text style={styles.summaryStatusLabel}>Status :</Text>
              <View style={styles.summaryStatusPill}>
                <Text style={styles.summaryStatusPillText}>{projectMeta.status}</Text>
              </View>
            </View>

            <View style={styles.summaryCompletionBlock}>
              <Text style={styles.summaryCompletionLabel}>Completion Date</Text>
              <Text style={styles.summaryCompletionValue}>{projectMeta.completionDate}</Text>
            </View>
          </View>

          <View style={styles.summaryContributorsRow}>
            <View style={styles.summaryAvatarsStack}>
              {projectMeta.contributors?.slice(0, 3).map((imageSource: any, index: number) => (
                <Image
                  key={index}
                  source={imageSource}
                  style={[styles.summaryMiniAvatar, { left: index * 18 }]}
                />
              ))}
              {projectMeta.additionalMembers ? (
                <View style={[styles.summaryMoreAvatar, { left: (projectMeta.contributors?.length ?? 0) * 18 }]}> 
                  <Text style={styles.summaryMoreAvatarText}>+{projectMeta.additionalMembers}</Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>

        <View style={styles.contractHeader}>
          <Text style={styles.contractTitle}>Terms</Text>
          <Text style={styles.contractSubtitle}>Please review before accepting the agreement.</Text>
        </View>

        <View style={styles.contractContent}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Confidentiality</Text>
            <Text style={styles.sectionText}>
              All members agree to maintain strict confidentiality regarding proprietary information, 
              research findings, and innovative concepts shared within this space. Information shared 
              in confidence must not be disclosed to external parties without explicit written consent.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Intellectual Property</Text>
            <Text style={styles.sectionText}>
              All intellectual property created within this innovation space remains the property of 
              the original creator unless otherwise agreed upon in writing. Collaborative works will 
              be governed by separate agreements as needed.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Collaboration Guidelines</Text>
            <Text style={styles.sectionText}>
              Members agree to collaborate respectfully, share knowledge constructively, and contribute 
              to the collective success of the innovation space. Disruptive behavior or violation of 
              community guidelines may result in removal from the space.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>4. Data Protection</Text>
            <Text style={styles.sectionText}>
              All personal and project data shared within this space will be protected according to 
              applicable privacy laws and regulations. Members are responsible for ensuring their 
              contributions comply with data protection requirements.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>5. Termination</Text>
            <Text style={styles.sectionText}>
              Either party may terminate this agreement with 30 days written notice. Upon termination, 
              all confidential information must be returned or destroyed, and ongoing obligations 
              regarding confidentiality will continue indefinitely.
            </Text>
          </View>
        </View>

        <View style={styles.acceptanceSection}>
          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => setHasReadTerms(!hasReadTerms)}
          >
            <View style={[styles.checkbox, hasReadTerms && styles.checkboxChecked]}>
              {hasReadTerms && <Icon name="checkmark" size={16} color="#fff" />}
            </View>
            <Text style={styles.checkboxText}>
              I have read and understood the terms of this agreement
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.acceptButton, (!hasReadTerms || isAccepting) && styles.acceptButtonDisabled]}
            onPress={handleAcceptContract}
            disabled={!hasReadTerms || isAccepting}
          >
            <Icon name="checkmark-circle" size={20} color="#fff" />
            <Text style={styles.acceptButtonText}>
              {isAccepting ? 'Accepting...' : 'Accept Contract'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.legalNotice}>
          <Text style={styles.legalText}>
            By accepting this contract, you agree to be bound by all terms and conditions outlined above. 
            This agreement is legally binding and enforceable under applicable law.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    padding: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.16)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    textAlign: 'center',
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  roleBadgeText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '600',
    color: '#B45309',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  summarySection: {
    paddingTop: 20,
    paddingBottom: 12,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  summarySubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B7280',
  },
  summaryMetaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  summaryStatusBlock: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryStatusLabel: {
    fontSize: 13,
    color: '#4B5563',
    marginRight: 8,
  },
  summaryStatusPill: {
    backgroundColor: '#FACC15',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
  },
  summaryStatusPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7C2D12',
  },
  summaryCompletionBlock: {
    alignItems: 'flex-end',
  },
  summaryCompletionLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  summaryCompletionValue: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  summaryContributorsRow: {
    marginTop: 18,
  },
  summaryAvatarsStack: {
    flexDirection: 'row',
    position: 'relative',
    height: 36,
    alignItems: 'center',
  },
  summaryMiniAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'absolute',
  },
  summaryMoreAvatar: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryMoreAvatarText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  contractHeader: {
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  contractTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 12,
    marginBottom: 4,
  },
  contractSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  contractContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  acceptanceSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#F97316',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },
  checkboxText: {
    flex: 1,
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  acceptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F97316',
    padding: 16,
    borderRadius: 8,
  },
  acceptButtonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  acceptButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  legalNotice: {
    backgroundColor: '#FFF7ED',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F97316',
    marginBottom: 80,
  },
  legalText: {
    fontSize: 12,
    color: '#9A3412',
    lineHeight: 18,
  },
});
