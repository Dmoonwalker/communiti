import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, Dimensions, TextInput, TouchableOpacity } from 'react-native';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.65;

export default function VerificationScreen({ navigation }: any) {
  const [code, setCode] = useState(['', '', '', '']);
  const inputs = [useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null)];

  const handleChange = (text: string, idx: number) => {
    if (text.length > 1) text = text.slice(-1);
    const newCode = [...code];
    newCode[idx] = text;
    setCode(newCode);
    if (text && idx < 3) {
      inputs[idx + 1].current?.focus();
    }
  };

  useEffect(() => {
    if (code.every(d => d.length === 1)) {
      navigation.navigate('Role');
    }
  }, [code, navigation]);

  return (
    <ImageBackground
      source={require('../../assets/login-bg-2.png')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Green card at the bottom */}
      <View style={styles.cardWrapper}>
        <Image
          source={require('../../assets/login-rectangle-2.png')}
          style={styles.card}
          resizeMode="stretch"
        />
        <View style={styles.contentOverlay}>
          <Text style={styles.title}>Enter Verification Code</Text>
          <Text style={styles.subtitle}>We've sent a verification code to your email id.</Text>
          <View style={styles.codeRow}>
            {code.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={inputs[idx]}
                style={styles.codeInput}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={text => handleChange(text, idx)}
                returnKeyType="next"
                textAlign="center"
                autoFocus={idx === 0}
              />
            ))}
          </View>
          <View style={styles.resendRow}>
            <Text style={styles.resendText}>Didn't receive a code? </Text>
            <TouchableOpacity>
              <Text style={styles.resendLink}>Tap to Resend</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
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
    paddingTop: 36,
  },
  title: {
    color: '#FFD600',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 28,
    textAlign: 'center',
  },
  subtitle: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 32,
    fontWeight: '500',
    lineHeight: 20,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  codeInput: {
    width: 56,
    height: 56,
    backgroundColor: '#fff',
    borderRadius: 12,
    fontSize: 28,
    fontWeight: 'bold',
    marginHorizontal: 8,
    textAlign: 'center',
    color: '#222',
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  resendText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  resendLink: {
    color: '#FFD600',
    fontSize: 15,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
