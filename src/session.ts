import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const KEY = "diary10_token";
let webMemoryToken: string | null = null;

export async function saveToken(token: string) {
  if (Platform.OS === "web") {
    webMemoryToken = token;
    return;
  }
  await SecureStore.setItemAsync(KEY, token);
}

export async function loadToken() {
  if (Platform.OS === "web") {
    return webMemoryToken;
  }
  return SecureStore.getItemAsync(KEY);
}

export async function clearToken() {
  if (Platform.OS === "web") {
    webMemoryToken = null;
    return;
  }
  await SecureStore.deleteItemAsync(KEY);
}
