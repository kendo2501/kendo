import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [diemHocLuc, setDiemHocLuc] = useState('');
  const [diemCong, setDiemCong] = useState('');

  const getDiemUuTien = () => {
    const hocLuc = parseFloat(diemHocLuc);
    const cong = parseFloat(diemCong);

    if (isNaN(hocLuc) || isNaN(cong)) return 0;

    const tong = hocLuc + cong;

    if (tong < 75) return cong;

    const diemUT = ((100 - hocLuc - cong) / 25) * cong;
    return Math.round(diemUT * 100) / 100;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tính điểm ưu tiên thực tế</Text>

      <Text style={styles.label}>Nhập điểm học lực (thang 100):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="VD: 68.5"
        value={diemHocLuc}
        onChangeText={setDiemHocLuc}
      />

      <Text style={styles.label}>Nhập điểm cộng (quy đổi thang 100):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="VD: 3.33"
        value={diemCong}
        onChangeText={setDiemCong}
      />

      <View style={styles.resultBox}>
        <Text style={styles.result}>
          ✅ Điểm học lực + điểm cộng: {(parseFloat(diemHocLuc) + parseFloat(diemCong) || 0).toFixed(2)}
        </Text>
        <Text style={styles.result}>
          🎯 Điểm ưu tiên thực tế: {getDiemUuTien().toFixed(2)} điểm
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#f2f2f2',
    flexGrow: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#34495e',
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    color: '#2c3e50',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  resultBox: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#ecf0f1',
    borderRadius: 10,
  },
  result: {
    fontSize: 16,
    marginBottom: 8,
    color: '#2c3e50',
  },
});
