import { backendUrl } from "@/lib/constants";
import axios from "axios";
import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type User = {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  setUser: (user: User | null) => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/auth/me`,
          {
            withCredentials: true,
          }
        );

        setUser(response.data.data ?? null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);


   return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
