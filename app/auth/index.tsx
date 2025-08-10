import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  danger: '#dc3545',
};

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const { login, register } = useAuth();

  // Validação simples
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    if (!email || !password) return false;
    if (!validateEmail(email)) return false;
    if (password.length < 6) return false;
    
    if (!isLogin) {
      if (!name || !phone) return false;
      if (password !== confirmPassword) return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Erro', 'Preencha todos os campos corretamente');
      return;
    }

    setLoading(true);
    
    try {
      if (isLogin) {
        await login(email.toLowerCase().trim(), password);
        router.replace('/(tabs)');
      } else {
        await register({
          name: name.trim(),
          email: email.toLowerCase().trim(),
          password,
          phone: phone.replace(/[^\d]/g, ''),
          role: 'student',
        });
        Alert.alert(
          'Sucesso!',
          'Conta criada com sucesso. Faça login para continuar.',
          [{ text: 'OK', onPress: () => setIsLogin(true) }]
        );
      }
    } catch (error) {
      Alert.alert(
        'Erro',
        isLogin ? 'Falha no login. Verifique suas credenciais.' : 'Falha no cadastro. Tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  const formatPhone = (text: string) => {
    const cleanText = text.replace(/[^\d]/g, '');
    let formattedText = cleanText;
    
    if (cleanText.length >= 2) {
      formattedText = `(${cleanText.slice(0, 2)}) `;
      if (cleanText.length >= 7) {
        formattedText += `${cleanText.slice(2, 7)}-${cleanText.slice(7, 11)}`;
      } else if (cleanText.length > 2) {
        formattedText += cleanText.slice(2);
      }
    }
    
    return formattedText;
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>
              <Text style={styles.logoDri}>DRI</Text>
              <Text style={styles.logoRoad}>ROAD</Text>
            </Text>
            <Text style={styles.logoSubtitle}>
              {isLogin ? 'Entrar na sua conta' : 'Criar nova conta'}
            </Text>
          </View>

          {/* Toggle Login/Register */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleButton, isLogin && styles.toggleButtonActive]}
              onPress={() => setIsLogin(true)}>
              <Text style={[styles.toggleText, isLogin && styles.toggleTextActive]}>
                Entrar
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, !isLogin && styles.toggleButtonActive]}
              onPress={() => setIsLogin(false)}>
              <Text style={[styles.toggleText, !isLogin && styles.toggleTextActive]}>
                Cadastrar
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Name Input - Only for register */}
            {!isLogin && (
              <View style={styles.inputContainer}>
                <User size={20} color={colors.darkGray} />
                <TextInput
                  style={styles.textInput}
                  placeholder="Nome completo"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  placeholderTextColor={colors.darkGray}
                  returnKeyType="next"
                />
              </View>
            )}

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Mail size={20} color={colors.darkGray} />
              <TextInput
                style={styles.textInput}
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                placeholderTextColor={colors.darkGray}
                returnKeyType="next"
              />
            </View>

            {/* Phone Input - Only for register */}
            {!isLogin && (
              <View style={styles.inputContainer}>
                <Phone size={20} color={colors.darkGray} />
                <TextInput
                  style={styles.textInput}
                  placeholder="Telefone (11) 99999-9999"
                  value={phone}
                  onChangeText={(text) => setPhone(formatPhone(text))}
                  keyboardType="phone-pad"
                  placeholderTextColor={colors.darkGray}
                  returnKeyType="next"
                  maxLength={15}
                />
              </View>
            )}

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Lock size={20} color={colors.darkGray} />
              <TextInput
                style={styles.textInput}
                placeholder="Senha"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                placeholderTextColor={colors.darkGray}
                returnKeyType={isLogin ? "done" : "next"}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeOff size={20} color={colors.darkGray} />
                ) : (
                  <Eye size={20} color={colors.darkGray} />
                )}
              </TouchableOpacity>
            </View>

            {/* Confirm Password Input - Only for register */}
            {!isLogin && (
              <View style={styles.inputContainer}>
                <Lock size={20} color={colors.darkGray} />
                <TextInput
                  style={styles.textInput}
                  placeholder="Confirmar senha"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  placeholderTextColor={colors.darkGray}
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? (
                    <EyeOff size={20} color={colors.darkGray} />
                  ) : (
                    <Eye size={20} color={colors.darkGray} />
                  )}
                </TouchableOpacity>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                !validateForm() && styles.submitButtonDisabled
              ]}
              onPress={handleSubmit}
              disabled={!validateForm() || loading}>
              <Text style={styles.submitButtonText}>
                {loading ? 'Aguarde...' : isLogin ? 'Entrar' : 'Cadastrar'}
              </Text>
            </TouchableOpacity>

            {/* Forgot Password - Only for login */}
            {isLogin && (
              <TouchableOpacity
                style={styles.forgotPasswordContainer}
                onPress={() => Alert.alert('Info', 'Funcionalidade em desenvolvimento')}>
                <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoText: {
    fontSize: 56,
    fontWeight: 'bold',
  },
  logoDri: {
    color: colors.secondary,
  },
  logoRoad: {
    color: colors.primary,
  },
  logoSubtitle: {
    color: colors.secondary,
    fontSize: 18,
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 4,
    marginBottom: 32,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleButtonActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  toggleTextActive: {
    color: colors.secondary,
  },
  formContainer: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 16,
  },
  textInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
    minHeight: 20,
  },
  eyeButton: {
    padding: 4,
  },
  submitButton: {
    backgroundColor: colors.primary,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonDisabled: {
    backgroundColor: colors.gray,
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  forgotPasswordText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
});