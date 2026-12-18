
import AsyncStorage from
  '@react-native-async-storage/async-storage';

import type { PersistConfig } from 'redux-persist';

import type { AuthState } from '@/types/auth';

export const persistConfig: PersistConfig<AuthState> = {
  key: 'auth',
  storage: AsyncStorage,
  whitelist: ['email', 'password', 'isAuthenticated'],
};
