// Synchronous-feeling key/value store backed by AsyncStorage.
// AsyncStorage itself is async, but every `hm:`-prefixed key gets hydrated
// into an in-memory cache once at startup (see hydrateStore(), awaited in
// app/_layout.tsx before anything renders), so every hook built on top of
// readKV/writeKV can stay perfectly synchronous — matching the original
// web app's localStorage-based hooks 1:1, with no loading states threaded
// through 20+ screens.
import AsyncStorage from "@react-native-async-storage/async-storage";

type Listener = (key: string) => void;

const cache = new Map<string, unknown>();
const listeners = new Set<Listener>();
let hydrated = false;

export async function hydrateStore() {
  const keys = await AsyncStorage.getAllKeys();
  const hmKeys = keys.filter((k) => k.startsWith("hm:"));
  if (hmKeys.length) {
    const pairs = await AsyncStorage.multiGet(hmKeys);
    for (const [key, raw] of pairs) {
      if (raw == null) continue;
      try {
        cache.set(key, JSON.parse(raw));
      } catch {
        // corrupt entry — drop it
      }
    }
  }
  hydrated = true;
}

export function isStoreHydrated() {
  return hydrated;
}

export function readKV<T>(key: string, fallback: T): T {
  return cache.has(key) ? (cache.get(key) as T) : fallback;
}

// Screens further back in the navigation stack stay mounted (Expo Router/
// React Navigation don't unmount on push), so a write here can otherwise
// notify a still-subscribed listener while React is mid-render/commit for
// the screen that's currently on top. A microtask isn't enough separation —
// React's own passive-effect flush is itself microtask-scheduled — so this
// needs a full macrotask to land after React is completely done with the
// current work loop.
function notify(keys: string[]) {
  setTimeout(() => {
    for (const key of keys) {
      for (const listener of listeners) listener(key);
    }
  }, 0);
}

export function writeKV<T>(key: string, value: T) {
  cache.set(key, value);
  AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => {});
  notify([key]);
}

export function subscribeKV(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Used by Delete Account — wipes every hm:* key, both cache and disk.
export function clearAllKV() {
  const keys = Array.from(cache.keys()).filter((k) => k.startsWith("hm:"));
  for (const key of keys) cache.delete(key);
  AsyncStorage.multiRemove(keys).catch(() => {});
  notify(keys);
}
