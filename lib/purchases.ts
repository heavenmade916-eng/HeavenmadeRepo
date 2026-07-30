// RevenueCat integration. Requires the user's own RevenueCat project with:
//   - An entitlement named "premium" (see ENTITLEMENT_ID below)
//   - A "default" offering with a `monthly` and an `annual` package attached,
//     each pointing at a real App Store Connect / Google Play subscription
//     product with a free-trial introductory offer configured on the
//     product itself (RevenueCat doesn't have a separate "start trial" call —
//     purchasing an eligible product IS what triggers the store's trial).
//   - EXPO_PUBLIC_REVENUECAT_IOS_KEY / EXPO_PUBLIC_REVENUECAT_ANDROID_KEY set
//     in mobile/.env (RevenueCat dashboard → Project Settings → API Keys).
import { useEffect, useState } from "react";
import { Platform } from "react-native";
import Purchases, { LOG_LEVEL, type CustomerInfo, type PurchasesOffering } from "react-native-purchases";

export const ENTITLEMENT_ID = "premium";

const IOS_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY;
const ANDROID_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY;

let configured = false;

export function isPurchasesAvailable() {
  return configured;
}

// Safe to call multiple times; only configures once. No-ops on web (no
// RevenueCat web billing set up here) or if the API key isn't set yet.
export function configurePurchases(appUserID?: string) {
  if (configured || Platform.OS === "web") return;
  const apiKey = Platform.OS === "ios" ? IOS_API_KEY : ANDROID_API_KEY;
  if (!apiKey) {
    if (__DEV__) console.warn("[purchases] No RevenueCat API key set — premium purchases are disabled.");
    return;
  }
  Purchases.configure({ apiKey, appUserID: appUserID ?? null });
  if (__DEV__) Purchases.setLogLevel(LOG_LEVEL.DEBUG);
  configured = true;
}

export function hasActiveEntitlement(info: CustomerInfo | null | undefined): boolean {
  return !!info?.entitlements.active[ENTITLEMENT_ID];
}

export async function fetchCustomerInfo(): Promise<CustomerInfo | null> {
  if (!configured) return null;
  try {
    return await Purchases.getCustomerInfo();
  } catch {
    return null;
  }
}

export async function fetchCurrentOffering(): Promise<PurchasesOffering | null> {
  if (!configured) return null;
  try {
    const offerings = await Purchases.getOfferings();
    return offerings.current;
  } catch {
    return null;
  }
}

// Reactive customer info: initial fetch + live updates whenever a purchase,
// restore, or renewal changes entitlement status.
export function useCustomerInfo() {
  const [info, setInfo] = useState<CustomerInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    fetchCustomerInfo().then((i) => {
      if (!cancelled) {
        setInfo(i);
        setLoading(false);
      }
    });
    const listener = (updated: CustomerInfo) => setInfo(updated);
    Purchases.addCustomerInfoUpdateListener(listener);
    return () => {
      cancelled = true;
      Purchases.removeCustomerInfoUpdateListener(listener);
    };
  }, []);

  return { customerInfo: info, loading, isPremium: hasActiveEntitlement(info) };
}
