import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0ffff",
    padding: 16
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 20,
    color: "#990000"
  },
  text: {
    fontSize: 16,
    color: "#333",
    marginTop: 10
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    margin: 10,
    borderRadius: 5,
    fontSize: 16,
    width: "100%"
  },
  button: {
    marginTop: 20
  }
});

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState("");

  function calcularIMC() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    if (isNaN(p) || isNaN(a) || p <= 0 || a <= 0) {
      setImc(null);
      setClassificacao("");
      return;
    }

    const resultado = p / (a * a);
    setImc(resultado);

    if (resultado < 18.5) {
      setClassificacao("Abaixo do peso");
    } else if (resultado < 25) {
      setClassificacao("Peso normal");
    } else if (resultado < 30) {
      setClassificacao("Sobrepeso");
    } else if (resultado < 35) {
      setClassificacao("Obesidade grau 1");
    } else if (resultado < 40) {
      setClassificacao("Obesidade grau 2");
    } else {
      setClassificacao("Obesidade grau 3");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de IMC</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o peso (kg)"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite a altura (m)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />
      <View style={styles.button}>
        <Button title="Calcular" color="#990000" onPress={calcularIMC} />
      </View>
      {imc !== null && (
        <>
          <Text style={styles.text}>IMC: {imc.toFixed(2)}</Text>
          <Text style={styles.text}>Classificação: {classificacao}</Text>
        </>
      )}
    </View>
  );
}