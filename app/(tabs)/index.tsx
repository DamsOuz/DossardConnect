import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useAnnouncements from "../../hooks/useAnnouncements";

export default function HomeScreen() {
  const { announcements, loading } = useAnnouncements();

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="text-gray-600 mt-2">Chargement des annonces...</Text>
      </SafeAreaView>
    );
  }

  if (announcements.length === 0) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-lg text-gray-600">Aucune annonce disponible.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={announcements}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="border border-gray-200 rounded-2xl p-4 mb-4 shadow-sm">
            <Text className="text-lg font-bold text-gray-800">
              {item.title}
            </Text>
            <Text className="text-gray-500 mt-1">{item.location}</Text>
            <Text className="text-blue-600 font-semibold mt-2">
              {item.price} €
            </Text>
            {item.description && (
              <Text className="text-gray-600 mt-1">{item.description}</Text>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}
