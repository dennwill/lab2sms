// app/index.js
import { useLocalSearchParams, useRouter } from "expo-router";
import * as SMS from "expo-sms";
import React, { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (params?.selectedPhoneNumber) {
      const phone = Array.isArray(params.selectedPhoneNumber)
        ? params.selectedPhoneNumber[0]
        : params.selectedPhoneNumber;

      setPhoneNumber(phone);
    }
  }, [params?.selectedPhoneNumber]);

  const handleSendSMS = async () => {
    const isAvailable = await SMS.isAvailableAsync();
    if (isAvailable) {
      if (!phoneNumber) {
        Alert.alert("Error", "Please select a contact first.");
        return;
      }
      await SMS.sendSMSAsync([phoneNumber], message);
    } else {
      Alert.alert("Error", "SMS is not available on this device");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>
        <Button title="Get Phone Number" onPress={() => router.push("/contacts")} />
        <Button title="Send Message" onPress={handleSendSMS} />
      </View>

      <Text style={styles.label}>Sending to: {phoneNumber || "No contact selected"}</Text>

      <TextInput
        style={styles.textArea}
        placeholder="Msg"
        multiline
        numberOfLines={10}
        value={message}
        onChangeText={setMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  label: { marginBottom: 10, fontWeight: "bold" },
  textArea: { borderWidth: 1, borderColor: "#ccc", padding: 10, minHeight: 200, textAlignVertical: "top" },
});
