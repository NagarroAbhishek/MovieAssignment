
export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  email: string;
  password: string;
  isAuthenticated: boolean;
}

export interface AuthFormData {
  email: string;
  password: string;
}
