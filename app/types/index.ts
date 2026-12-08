export interface Patient {
  id: string;
  name: string;
  condition: string;
  phone: string;
  isActive: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    email: string
  } | null;
}