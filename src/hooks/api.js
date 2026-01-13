import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import { useMemo } from "react";

export const useApi = () => {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL,
    });

    instance.interceptors.request.use(async (config) => {
      if (!isLoaded || !isSignedIn) {
        return config;
      }

      const token = await getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });

    return instance;
  }, [getToken, isLoaded, isSignedIn]);

  return api;
};
