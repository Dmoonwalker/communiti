import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, Dimensions, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthContext } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.65;

const roles = [
  {
    key: 'investor',
    label: 'Investor',
    image: require('../../assets/investor.png'),
    highlight: '#FF9900',
  },
  {
    key: 'academia',
    label: 'Academia',
    image: require('../../assets/academia.png'),
    highlight: '#fff',
  },
  {
    key: 'artisan',
    label: 'Artisan',
    image: require('../../assets/artisan.png'),
    highlight: '#fff',
  },
  {
    key: 'innovators',
    label: 'Innov8tors',
    image: require('../../assets/innovators.png'),
    highlight: '#fff',
  },
];

export default function RoleScreen({ navigation }: any) {
  const [selected, setSelected] = useState('investor');
  const [loading, setLoading] = useState(false);
  const { user, refreshProfile } = useAuthContext();

  const handleContinue = async () => {
    if (!user) {
      Alert.alert('Error', 'No user found. Please try logging in again.');
      return;
    }

    setLoading(true);
    try {
      // Map the selected role to the correct database role
      const roleMapping: { [key: string]: string } = {
        'investor': 'expert',
        'academia': 'academic', 
        'artisan': 'artisan',
        'innovators': 'expert'
      };

      const dbRole = roleMapping[selected] || 'expert';
      const userName = user.user_metadata?.name || user.email?.split('@')[0] || 'User';

      const result = await profileService.createProfile(user.id, userName, dbRole);
      
      if (result.success) {
        // Refresh the profile in the auth context
        await refreshProfile();
        // The app will automatically navigate to MainApp due to the navigation logic
      } else {
        Alert.alert('Error', result.error || 'Failed to create profile. Please try again.');
      }
    } catch (error) {
      console.error('Profile creation error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <ImageBackground
        source={require('../../assets/login-bg-2.png')}
        style={styles.background}
        resizeMode="cover"
      >
      <View style={styles.cardWrapper}>
        <Image
          source={require('../../assets/login-rectangle-2.png')}
          style={styles.card}
          resizeMode="stretch"
        />
        <View style={styles.contentOverlay}>
          <Text style={styles.title}>Role</Text>
          <Text style={styles.subtitle}>Select who you are</Text>
          <View style={styles.grid}>
            {roles.map((role) => (
              <TouchableOpacity
                key={role.key}
                style={[
                  styles.roleBox,
                  selected === role.key && { backgroundColor: '#FF9900', borderWidth: 2, borderColor: '#FF9900' }
                ]}
                onPress={() => setSelected(role.key)}
                activeOpacity={0.8}
              >
                <Image source={role.image} style={styles.roleImage} resizeMode="contain" />
                <Text style={[
                  styles.roleLabel,
                  selected === role.key && { color: '#fff', fontWeight: 'bold' }
                ]}>
                  {role.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity 
            style={[styles.continueButton, loading && styles.continueButtonDisabled]} 
            onPress={handleContinue}
            disabled={loading}
          >
            <Text style={styles.continueButtonText}>
              {loading ? 'Creating Profile...' : 'Continue'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const boxSize = (width * 0.9 - 48) / 2;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  background: {
    flex: 1,
    width,
    height,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  cardWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: width,
    height: CARD_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  card: {
    position: 'absolute',
    width: width,
    height: CARD_HEIGHT,
    left: 0,
    bottom: 0,
  },
  contentOverlay: {
    position: 'absolute',
    width: '100%',
    height: CARD_HEIGHT,
    left: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: {
    color: '#FFD600',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 24,
  },
  roleBox: {
    width: '45%', // Two per row
    aspectRatio: 1, // Square box
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  roleImage: {
    width: boxSize * 0.6,
    height: boxSize * 0.45,
    marginBottom: 8,
  },
  roleLabel: {
    fontSize: 16,
    color: '#34B233',
    fontWeight: '600',
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: '#FF9900',
    borderRadius: 32,
    paddingVertical: 14,
    width: '90%',
    alignItems: 'center',
    marginBottom: 18,
  },
  continueButtonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.7,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
