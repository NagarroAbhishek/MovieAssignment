
// export default CustomInput;
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import {I18nManager} from 'react-native';
import {useTranslation} from 'react-i18next';

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

const CustomInput = ({label, error, secureTextEntry, style, ...rest}: Props) => {
  const {t} = useTranslation();
  const [hidden, setHidden] = useState(true);
  const isPassword = !!secureTextEntry;
    const isRTL = I18nManager.isRTL;


  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.inputRow, !!error && styles.inputRowError]}>
        <TextInput
          {...rest}
          style={[
            styles.input,
            {
              textAlign: isRTL ? 'right' : 'left',
              writingDirection: isRTL ? 'rtl' : 'ltr',
            },
            style,
          ]}
          secureTextEntry={isPassword && hidden}
          placeholderTextColor="#9AA0A6"
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setHidden(prev => !prev)}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
            accessibilityRole="button"
            accessibilityLabel={hidden ? t('show') : t('hide')}>
            <Text style={styles.toggle}>{hidden ? t('show') : t('hide')}</Text>
          </TouchableOpacity>
        )}
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {marginBottom: 16},
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    paddingHorizontal: 12,
    minHeight: 52,
  },
  inputRowError: {borderColor: '#D32F2F'},
  input: {flex: 1, fontSize: 16, color: '#222222', paddingVertical: 10},
  toggle: {color: '#1565C0', fontWeight: '600', fontSize: 14, marginStart: 8},
  error: {color: '#D32F2F', fontSize: 12, marginTop: 4},
});

export default CustomInput;