import { Text, View } from "react-native";

export default function Profile() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="font-serif text-2xl text-divine">Me</Text>
      <Text className="mt-2 text-center font-sans text-xs text-muted-foreground">Placeholder — built in a later task.</Text>
    </View>
  );
}
