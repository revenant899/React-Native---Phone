import React from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";


export default function Index() {
  const [answer, setAnswer] = React.useState<number>(0);

  const showAlert = () => {
    Alert.alert(
      "Що ви зробите?",
      "Варіанти відповіді:",
      [
        { text: "Жоден", onPress: () => setAnswer(0) },
        { text: "Холерик", onPress: () => setAnswer(1) },
        { text: "Сангвінік", onPress: () => setAnswer(2) },

      ],
      { cancelable: false }
    );
  };

  const showAlert2 = () => {
    Alert.alert(
      "Що ви зробите?",
      "Варіанти відповіді:",
      [
        { text: "Флегматик", onPress: () => setAnswer(3) },
        { text: "Меланхолик", onPress: () => setAnswer(4) },
      ],
      { cancelable: false }
    );
  };

  const getTemperament = (answer: number): string => {
    switch (answer) {
      case 1: return "холерик";
      case 2: return "сангвінік";
      case 3: return "флегматик";
      case 4: return "меланхолик";
      default: return "Немає вибору";
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Ситуація:</Text>
      <Text>Ви сидите на лавці, до вас підсіла людина і</Text>
      <Text>ненароком сіла прямо на ваш телефон</Text>
      <Button title="Що ви зробите?" onPress={showAlert} />
      <Text>або</Text>
      <Button title="Що ви зробите?" onPress={showAlert2} />
      <Text>Результат:</Text>
      <Text>{"Ви: " + getTemperament(answer)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center", 
  },
});