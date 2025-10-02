import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ImageBackground, 
  Dimensions, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ActivityIndicator,
  ScrollView 
} from 'react-native';
import { useAuthContext } from '../../context/AuthContext';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.8;

export default function SignUpScreenAuth({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'academic' | 'artisan' | 'expert'>('academic');
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuthContext();

  const handleSignUp = async () => {
    // Validation
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      const result = await signUp(email.trim(), password, name.trim(), role);
      
      if (result.success) {
        Alert.alert(
          'Success!', 
          result.error || 'Account created successfully. Please check your email to verify your account.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Login')
            }
          ]
        );
      } else {
        Alert.alert('Sign Up Failed', result.error || 'Unable to create account');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const roleOptions = [
    { value: 'academic', label: 'Academic', icon: '🎓' },
    { value: 'artisan', label: 'Artisan', icon: '🎨' },
    { value: 'expert', label: 'Expert', icon: '💼' },
  ] as const;

  return (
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
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Join Communiti</Text>
            <Text style={styles.subtitle}>Create your account to get started</Text>
            
            {/* Name Input */}
            <View style={styles.inputLabelRow}>
              <Text style={styles.inputLabel}>Full Name</Text>
            </View>
            <View style={styles.inputRow}>
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>👤</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#888"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                editable={!isLoading}
              />
            </View>

            {/* Email Input */}
            <View style={styles.inputLabelRow}>
              <Text style={styles.inputLabel}>Email</Text>
            </View>
            <View style={styles.inputRow}>
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>✉</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#888"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            {/* Role Selection */}
            <View style={styles.inputLabelRow}>
              <Text style={styles.inputLabel}>Role</Text>
            </View>
            <View style={styles.roleContainer}>
              {roleOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.roleOption,
                    role === option.value && styles.roleOptionSelected
                  ]}
                  onPress={() => setRole(option.value)}
                  disabled={isLoading}
                >
                  <Text style={styles.roleIcon}>{option.icon}</Text>
                  <Text style={[
                    styles.roleLabel,
                    role === option.value && styles.roleLabelSelected
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Password Input */}
            <View style={styles.inputLabelRow}>
              <Text style={styles.inputLabel}>Password</Text>
            </View>
            <View style={styles.inputRow}>
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Create a password"
                placeholderTextColor="#888"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputLabelRow}>
              <Text style={styles.inputLabel}>Confirm Password</Text>
            </View>
            <View style={styles.inputRow}>
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>🔒</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                placeholderTextColor="#888"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity 
              style={[styles.signUpButton, isLoading && styles.signUpButtonDisabled]} 
              onPress={handleSignUp}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.signUpButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>

            {/* Sign In Link */}
            <View style={styles.signInRow}>
              <Text style={styles.signInText}>Already have an account? </Text>
              <TouchableOpacity 
                onPress={() => navigation.navigate('Login')}
                disabled={isLoading}
              >
                <Text style={styles.signInLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  cardWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: CARD_HEIGHT,
    justifyContent: 'flex-end',
  },
  card: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: CARD_HEIGHT,
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: CARD_HEIGHT,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  inputLabelRow: {
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 4,
    height: 56,
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: '#F0F8F0',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingRight: 16,
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  roleOption: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  roleOptionSelected: {
    borderColor: '#2E7D2E',
    backgroundColor: '#F0F8F0',
  },
  roleIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  roleLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  roleLabelSelected: {
    color: '#2E7D2E',
  },
  signUpButton: {
    backgroundColor: '#2E7D2E',
    borderRadius: 12,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  signUpButtonDisabled: {
    backgroundColor: '#666',
  },
  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  signInText: {
    color: '#E8F5E8',
    fontSize: 16,
  },
  signInLink: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
