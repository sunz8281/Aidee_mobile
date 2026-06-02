import * as ExpoLinking from 'expo-linking';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuthStore } from '@/src/store/authStore';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const router = useRouter();
  const { checkAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const redirectUrl = ExpoLinking.createURL('auth/callback');
      const loginUrl = `${API_URL}/auth/google?redirect_uri=${encodeURIComponent(redirectUrl)}`;

      const result = await WebBrowser.openAuthSessionAsync(loginUrl, redirectUrl);

      if (result.type === 'success') {
        await checkAuth();
        router.replace('/(tabs)');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-between px-6 py-12">
        <View className="flex-1 items-center justify-center gap-y-4">
          <View className="mb-2 h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <Text className="text-3xl font-bold text-white">A</Text>
          </View>

          <Text className="text-4xl font-bold text-text-primary">Aidee</Text>
          <Text className="text-center text-base text-text-secondary">
            AI 기반 회의 관리 플랫폼
          </Text>
        </View>

        <View className="w-full gap-y-3">
          <Pressable
            onPress={handleGoogleLogin}
            disabled={loading}
            className="flex-row items-center justify-center rounded-xl bg-primary px-6 py-4 active:opacity-80"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Image
                  source={{
                    uri: 'https://www.google.com/favicon.ico',
                  }}
                  className="mr-3 h-5 w-5"
                />
                <Text className="text-base font-semibold text-white">Google로 계속하기</Text>
              </>
            )}
          </Pressable>

          <Text className="text-center text-xs text-text-secondary">
            계속하면 서비스 이용약관 및 개인정보처리방침에 동의하게 됩니다.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
