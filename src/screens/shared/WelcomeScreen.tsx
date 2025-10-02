import React from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');
const RECT_HEIGHT = height * 0.5;
const LOGO_SIZE = 140;

export default function WelcomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <ImageBackground
        source={require('../../assets/login-bg.png')}
        style={styles.background}
        resizeMode="cover"
      >
      {/* Communiti logo above the green box */}
      <View style={styles.logoWrapper}>
        <Image
          source={require('../../assets/Communiti logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      {/* Login Rectangle at the bottom */}
      <View style={styles.loginRectangleWrapper}>
        <Image
          source={require('../../assets/login-rectangle.png')}
          style={styles.loginRectangle}
          resizeMode="stretch"
        />
        <View style={styles.contentOverlay}>
          <Text style={styles.welcomeText}>Welcome</Text>
          <Text style={styles.subtitle}>
            Together, let's shape the future where innovation leads, research guides, and investment drives impact.
          </Text>
          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.signUpButton} onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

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
  logoWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: RECT_HEIGHT + 32,
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
  },
  loginRectangleWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: width,
    height: RECT_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginRectangle: {
    position: 'absolute',
    width: width,
    height: RECT_HEIGHT,
    left: 0,
    bottom: 0,
  },
  contentOverlay: {
    position: 'absolute',
    width: '100%',
    height: RECT_HEIGHT,
    left: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 32,
    paddingTop: '20%',
  },
  welcomeText: {
    color: '#fff',
    fontSize: 46,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  subtitle: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'left',
    alignSelf: 'flex-start',
    marginBottom: 32,
    fontWeight: '400',
    lineHeight: 22,
    paddingHorizontal: 0,
  },
  loginButton: {
    backgroundColor: '#34B233',
    borderRadius: 32,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    marginBottom: 18,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  signUpButton: {
    backgroundColor: '#FF9900',
    borderRadius: 32,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
