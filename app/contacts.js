// app/contacts.js
import * as Contacts from "expo-contacts";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ContactsScreen() {
  const router = useRouter();
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === "granted") {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        setContacts(data);
      } else {
        Alert.alert("No contacts found");
      }
    } else {
      Alert.alert("Permission to access contacts was denied");
    }
  };

  const handleSelectContact = (contact) => {
    if (contact.phoneNumbers && contact.phoneNumbers.length > 0) {
      const phoneNumber = contact.phoneNumbers[0].number;
      router.navigate({ pathname: "/", params: { selectedPhoneNumber: phoneNumber } });
    } else {
      Alert.alert("This contact does not have a phone number");
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Read Contacts" onPress={loadContacts} />

      <View style={styles.pickerContainer}>
        <Text style={styles.pickerTitle}>Phone Number (Contact) Picker</Text>
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.contactItem} onPress={() => handleSelectContact(item)}>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text>{item.phoneNumbers ? item.phoneNumbers[0].number : "No number"}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  pickerContainer: { flex: 1, marginTop: 20, borderWidth: 1, borderStyle: "dashed", borderColor: "#666", padding: 10 },
  pickerTitle: { textAlign: "center", marginBottom: 10, color: "#666" },
  contactItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: "#eee" },
  contactName: { fontWeight: "bold" },
});
