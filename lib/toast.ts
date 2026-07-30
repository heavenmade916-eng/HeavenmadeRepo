import Toast from "react-native-toast-message";

// Thin wrapper matching sonner's `toast.success()/toast.error()` call shape
// so every ported screen reads identically to its web counterpart.
export const toast = {
  success(message: string) {
    Toast.show({ type: "success", text1: message });
  },
  error(message: string) {
    Toast.show({ type: "error", text1: message });
  },
  info(message: string) {
    Toast.show({ type: "info", text1: message });
  },
};
