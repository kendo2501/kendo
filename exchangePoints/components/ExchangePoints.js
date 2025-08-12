import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const scoreTable = [
  { SAT: 1600, ACT: 36, IB: 42, 'A‑Level': 'A*', score100: 100 },
  { SAT: 1584, ACT: null, IB: null, 'A‑Level': null, score100: 99 },
  { SAT: 1568, ACT: 35, IB: 41, 'A‑Level': null, score100: 98 },
  { SAT: 1552, ACT: null, IB: null, 'A‑Level': null, score100: 97 },
  { SAT: 1536, ACT: 40, IB: null, 'A‑Level': null, score100: 96 },
  { SAT: 1520, ACT: 34, IB: null, 'A‑Level': 'A*', score100: 95 },
  { SAT: 1504, ACT: 39, IB: null, 'A‑Level': null, score100: 94 },
  { SAT: 1488, ACT: 33, IB: null, 'A‑Level': null, score100: 93 },
  { SAT: 1472, ACT: null, IB: null, 'A‑Level': null, score100: 92 },
  { SAT: 1456, ACT: 38, IB: null, 'A‑Level': null, score100: 91 },
  { SAT: 1440, ACT: 32, IB: null, 'A‑Level': null, score100: 90 },
  { SAT: 1424, ACT: 37, IB: null, 'A‑Level': null, score100: 89 },
  { SAT: 1408, ACT: 31, IB: null, 'A‑Level': null, score100: 88 },
  { SAT: 1392, ACT: null, IB: null, 'A‑Level': null, score100: 87 },
  { SAT: 1376, ACT: 30, IB: 36, 'A‑Level': null, score100: 86 },
  { SAT: 1360, ACT: null, IB: null, 'A‑Level': 'A', score100: 85 },
  { SAT: 1344, ACT: 29, IB: 35, 'A‑Level': null, score100: 84 },
  { SAT: 1328, ACT: null, IB: null, 'A‑Level': null, score100: 83 },
  { SAT: 1312, ACT: 28, IB: 34, 'A‑Level': null, score100: 82 },
  { SAT: 1296, ACT: 27, IB: null, 'A‑Level': null, score100: 81 },
  { SAT: 1280, ACT: null, IB: null, 'A‑Level': null, score100: 80 },
  { SAT: 1264, ACT: 33, IB: null, 'A‑Level': null, score100: 79 },
  { SAT: 1248, ACT: 26, IB: null, 'A‑Level': null, score100: 78 },
  { SAT: 1232, ACT: 32, IB: null, 'A‑Level': null, score100: 77 },
  { SAT: 1216, ACT: 25, IB: null, 'A‑Level': null, score100: 76 },
  { SAT: 1200, ACT: null, IB: null, 'A‑Level': 'B', score100: 75 },
  { SAT: 1184, ACT: 24, IB: null, 'A‑Level': null, score100: 74 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 73 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 72 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 71 },
  { SAT: null, ACT: 29, IB: null, 'A‑Level': null, score100: 69 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 68 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 67 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 66 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': 'C', score100: 65 },
  { SAT: null, ACT: 27, IB: null, 'A‑Level': null, score100: 64 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 63 },
  { SAT: null, ACT: null, IB: null, 'A‑Level': null, score100: 62 },
];

const CertificateConverter = () => {
  const [type, setType] = useState('SAT');
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!input) {
      Alert.alert('Lỗi', 'Vui lòng nhập điểm');
      return;
    }

    const inputValue = type === 'A‑Level' ? input.toUpperCase() : parseFloat(input);

    if (type === 'A‑Level') {
      const matched = scoreTable.find((row) => row['A‑Level'] === inputValue);
      setResult(matched ? matched.score100 : 'Không tìm thấy điểm tương ứng');
      return;
    }

    const filtered = scoreTable
      .filter((row) => row[type] !== null && row[type] <= inputValue)
      .sort((a, b) => b[type] - a[type]);

    if (filtered.length > 0) {
      setResult(filtered[0].score100);
    } else {
      setResult('Không tìm thấy điểm tương ứng');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quy đổi điểm chứng chỉ quốc tế</Text>

      <Picker
        selectedValue={type}
        onValueChange={(val) => {
          setType(val);
          setInput('');
          setResult(null);
        }}
        style={styles.picker}
      >
        <Picker.Item label="SAT" value="SAT" />
        <Picker.Item label="ACT" value="ACT" />
        <Picker.Item label="IB" value="IB" />
        <Picker.Item label="A-Level" value="A‑Level" />
      </Picker>

      <TextInput
        placeholder={`Nhập điểm ${type}`}
        value={input}
        onChangeText={setInput}
        keyboardType={type === 'A‑Level' ? 'default' : 'numeric'}
        style={styles.input}
      />

      <Text style={styles.button} onPress={convert}>
        Quy đổi
      </Text>

      {result !== null && (
        <Text style={styles.result}>
          {typeof result === 'number' ? `Điểm quy đổi: ${result}/100` : result}
        </Text>
      )}
    </View>
  );
};

export default CertificateConverter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f4f4f5',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  picker: {
    backgroundColor: '#e5e7eb',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 6,
    borderColor: '#d4d4d8',
    borderWidth: 1,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: 12,
    textAlign: 'center',
    borderRadius: 6,
    fontWeight: 'bold',
  },
  result: {
    marginTop: 24,
    fontSize: 18,
    textAlign: 'center',
    color: '#16a34a',
  },
});
