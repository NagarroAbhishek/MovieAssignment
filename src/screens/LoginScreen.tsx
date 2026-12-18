import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';

import { useAppDispatch } from '@/hooks/useAppDispatch';
import { saveCredentials } from '@/store/authSlice';

import CustomInput from '@/components/CustomInput';
import PrimaryButton from '@/components/PrimaryButton';

import {
  validateEmail,
  validatePassword,
  isAuthFormValid,
  AuthFormData,
} from '@/validation/authValidation';

import { changeAppLanguage } from '@/localization/changeLanguage';

interface FormErrors {
  email?: string;
  password?: string;
}

interface FormTouched {
  email: boolean;
  password: boolean;
}

const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<FormTouched>({
    email: false,
    password: false,
  });

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (touched.email) {
      setErrors(prev => ({ ...prev, email: validateEmail(value) }));
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (touched.password) {
      setErrors(prev => ({ ...prev, password: validatePassword(value) }));
    }
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    setErrors(prev => ({ ...prev, email: validateEmail(email) }));
  };

  const handlePasswordBlur = () => {
    setTouched(prev => ({ ...prev, password: true }));
    setErrors(prev => ({ ...prev, password: validatePassword(password) }));
  };

  const formValid = isAuthFormValid({ email, password });

  const handleSubmit = () => {
    setTouched({ email: true, password: true });

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    setErrors({ email: emailError, password: passwordError });
    if (emailError || passwordError) {
      return;
    }

    const formData: AuthFormData = { email: email.trim(), password };

    // Saving credentials is enough: RootNavigator switches to Movies by itself.
    dispatch(saveCredentials(formData));
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TouchableOpacity
        style={styles.languageButton}
        onPress={changeAppLanguage}>
        <Text style={styles.languageText}>
          {isArabic ? 'English' : 'العربية'}
        </Text>
      </TouchableOpacity>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={styles.title}>{t('welcome')}</Text>
          <Text style={styles.subtitle}>{t('loginSubtitle')}</Text>

          <CustomInput
            label={t('email')}
            placeholder={t('email')}
            value={email}
            onChangeText={handleEmailChange}
            onBlur={handleEmailBlur}
            error={touched.email && errors.email ? t(errors.email) : undefined}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <CustomInput
            label={t('password')}
            placeholder={t('password')}
            value={password}
            onChangeText={handlePasswordChange}
            onBlur={handlePasswordBlur}
            error={
              touched.password && errors.password ? t(errors.password) : undefined
            }
            secureTextEntry
            autoCapitalize="none"
            maxLength={15}
          />

          <PrimaryButton
            title={t('submit')}
            onPress={handleSubmit}
            disabled={!formValid}
          />

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F5F6FA' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 500, alignSelf: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#222222', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666666', marginBottom: 24 },
  languageButton: {
    marginTop: 20,
    padding: 10,
    alignSelf: 'flex-end',
  },
  languageText: { color: '#1565C0', fontWeight: '600' },
});

export default LoginScreen;