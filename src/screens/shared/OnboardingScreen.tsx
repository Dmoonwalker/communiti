import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      {/* Header image */}
      <Image
        source={require('../../assets/image.png')}
        style={styles.headerImage}
        resizeMode="cover"
      />

      {/* Communiti logo, right below header image */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/Communiti logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Main text */}
      <Text style={styles.title}>Lets Connect</Text>
      <Text style={styles.subtitle}>
        When bold ideas meet deep knowledge and visionary support, we don't just imagine the future—we build it together.
      </Text>

      {/* Get started button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Welcome')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Get started →</Text>
      </TouchableOpacity>

      {/* Login Rectangle image at the bottom */}
      <View style={styles.loginRectangleWrapper}>
        <Image
          source={require('../../assets/login-rectangle.png')}
          style={styles.loginRectangle}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F7',
    alignItems: 'center',
    paddingTop: 0,
    paddingHorizontal: 0,
  },
  headerImage: {
    width: '100%',
    height: height * 0.3,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    backgroundColor: '#fff',
  },
  logoContainer: {
    width: '100%',
    alignItems: 'flex-end',
    marginTop: -24,
    marginBottom: 8,
    paddingRight: 24,
  },
  logo: {
    width: 56,
    height: 56,
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 8,
    elevation: 3,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#34B233',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  subtitle: {
    color: '#FF9900',
    fontSize: 16,
    textAlign: 'center',
    marginHorizontal: 24,
    marginBottom: 24,
    fontWeight: '500',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#34B233',
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 32,
    shadowColor: '#34B233',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginRectangleWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingBottom: 16,
  },
  loginRectangle: {
    width: width * 0.92,
    height: 90,
  },
});
