import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db } from "../../config/firebaseConfig";

export default function SellScreen() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    if (!title || !price || !location) {
      Alert.alert("Champs manquants", "Merci de remplir le titre, le prix et la localisation.");
      return;
    }

    try {
      await addDoc(collection(db, "announcements"), {
        title,
        price: parseFloat(price),
        location,
        description,
        createdAt: serverTimestamp(),
      });
      Alert.alert("Succès", "Ton annonce a été publiée !");
      setTitle("");
      setPrice("");
      setLocation("");
      setDescription("");
      Keyboard.dismiss(); // <-- ferme le clavier après envoi
    } catch (error) {
      console.error("Erreur Firestore :", error);
      Alert.alert("Erreur", "Impossible de publier l’annonce. Réessaie plus tard.");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView
          contentContainerStyle={{ padding: 16 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text className="text-2xl font-bold text-gray-800 mb-4">
            ➕ Vendre un dossard
          </Text>

          <TextInput
            placeholder="Nom de la course"
            value={title}
            onChangeText={setTitle}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss} // <-- ferme le clavier sur "Return"
            className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
          />

          <TextInput
            placeholder="Prix (€)"
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
          />

          <TextInput
            placeholder="Lieu / Ville"
            value={location}
            onChangeText={setLocation}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
          />

          <TextInput
            placeholder="Description (optionnelle)"
            multiline
            value={description}
            onChangeText={setDescription}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            className="border border-gray-300 rounded-xl px-4 py-3 mb-5"
          />

          <TouchableOpacity
            onPress={handleSubmit}
            className="bg-blue-600 rounded-2xl py-3"
          >
            <Text className="text-white text-center text-lg font-semibold">
              Publier mon annonce
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
