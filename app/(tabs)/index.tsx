import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center">
        <Text className="text-xl font-bold text-gray-800">🏠 Accueil</Text>
        <Text className="text-gray-600 mt-2">
          Ici s’afficheront les annonces de dossards disponibles.
        </Text>
      </View>
    </SafeAreaView>
  );
}
