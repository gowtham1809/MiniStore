import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getJSON(key: string, defaultValue = []) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return defaultValue;
    try {
      return JSON.parse(raw);
    } catch (e) {
      // If value is a raw boolean string like "true" or "false", JSON.parse should work,
      // but handle cases where it doesn't and fallback to string comparisons.
      if (raw === "true") return true;
      if (raw === "false") return false;
      return defaultValue;
    }
  } catch (e) {
    return defaultValue;
  }
}

export async function setJSON(key: string, value: any) {
  try {
    console.log(await AsyncStorage.setItem(key, JSON.stringify(value)));
    confirm("Data saved to storage");
  } catch (e) {
    console.log("Error saving data to storage", e);
  }
}

export async function removeItem(key: string) {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {}
}
