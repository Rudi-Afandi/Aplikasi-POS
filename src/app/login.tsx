import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Button, TextField, useTheme } from 'heroui-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../components/app-text';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      router.replace('/');
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 48,
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: 24,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-10">
          <View className="gap-3">
            <AppText className="text-3xl font-semibold text-foreground">
              Selamat Datang Kembali
            </AppText>
            <AppText className="text-base text-foreground/70">
              Masuk dengan email dan kata sandi untuk mulai mengelola POS kamu.
            </AppText>
          </View>

          <View className="gap-6">
            <TextField isRequired>
              <TextField.Label>Email</TextField.Label>
              <TextField.Input
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="nama@contoh.com"
              />
            </TextField>

            <TextField isRequired>
              <TextField.Label>Kata sandi</TextField.Label>
              <TextField.Input
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="Masukkan kata sandi"
              >
                <TextField.InputStartContent className="pointer-events-none">
                  <Ionicons
                    name="lock-closed-outline"
                    size={16}
                    color={colors.mutedForeground}
                  />
                </TextField.InputStartContent>
                <TextField.InputEndContent className="pointer-events-none">
                  <Ionicons
                    name="eye-outline"
                    size={16}
                    color={colors.mutedForeground}
                  />
                </TextField.InputEndContent>
              </TextField.Input>
            </TextField>
          </View>

          <View className="gap-4">
            <Button
              variant="primary"
              onPress={handleLogin}
              isDisabled={!email || !password || isSubmitting}
            >
              {isSubmitting ? 'Memproses…' : 'Masuk'}
            </Button>

            <AppText className="text-sm text-foreground/60 text-center">
              Gunakan kredensial tim untuk mengakses dashboard dan katalog POS.
            </AppText>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
