// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';
import auth from '@react-native-firebase/auth';
import { facebookLogin } from '../auth/FacebookLogin';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleEmailLogin() {
    try {
      await auth().signInWithEmailAndPassword(email, password);
      //navigation.replace('Home');
      //// No manual navigation → App.js will auto-switch onAuthStateChanged
      await facebookLogin()
    } catch (e) {
      console.log('Email login error:', e);
    }
  }

  async function handleFacebookLogin() {
    try {
      await facebookLogin();
      navigation.replace('Home');
    } catch (e) {
      console.log('Facebook login error:', e);
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://firebase.google.com/downloads/brand-guidelines/PNG/logo-vertical.png' }}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <TouchableOpacity style={styles.loginBtn} onPress={handleEmailLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.or}>────────  OR  ────────</Text>

      <TouchableOpacity style={styles.fbBtn} onPress={handleFacebookLogin}>
        <Text style={styles.fbText}>Continue with Facebook</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  loginBtn: {
    backgroundColor: '#fff',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  loginText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 16,
  },
  or: {
    marginVertical: 20,
    color: '#9CA3AF',
    fontSize: 12,
  },
  fbBtn: {
    backgroundColor: '#1877F2',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  fbText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
