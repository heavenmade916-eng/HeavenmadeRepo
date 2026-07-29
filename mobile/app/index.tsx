import { Text, View } from "react-native";

export default function BootCheck() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="font-serif text-3xl text-divine">HeavenMade</Text>
      <Text className="mt-2 text-center font-sans text-sm text-muted-foreground">
        Expo scaffold booted. NativeWind + fonts + router are wired up.
      </Text>
    </View>
  );
}
