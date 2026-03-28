import axios from "axios";
import { setupMocks } from "./mocks/handlers";

const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Create Axios Instance
export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const isDev = process.env.NODE_ENV === "development";

// Intercept requests if mock is enabled
// Set NEXT_PUBLIC_USE_MOCKS=true in .env.local to use the mock api
const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

if (useMocks && typeof window !== 'undefined') {
  console.warn("⚠️ API Mocking is ENABLED. All requests will be intercepted.");
  setupMocks(apiClient);
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Global error handler logging
    console.error("API Error Response:", error.response || error.message);
    return Promise.reject(error);
  }
);
