import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import axios from 'axios';

export default function HocLucScreen() {
  // Lớp 10
  const [lop10_1, setLop10_1] = useState('');
  const [lop10_2, setLop10_2] = useState('');
  const [lop10_3, setLop10_3] = useState('');

  // Lớp 11
  const [lop11_1, setLop11_1] = useState('');
  const [lop11_2, setLop11_2] = useState('');
  const [lop11_3, setLop11_3] = useState('');

  // Lớp 12
  const [lop12_1, setLop12_1] = useState('');
  const [lop12_2, setLop12_2] = useState('');
  const [lop12_3, setLop12_3] = useState('');

  // THPT
  const [tn1, setTN1] = useState('');
  const [tn2, setTN2] = useState('');
  const [tn3, setTN3] = useState('');

  const [ketQua, setKetQua] = useState(null);

  const handleTinhAPI = async () => {
    try {
      // Tính tổng điểm tổ hợp từng lớp
      const diem10 = parseFloat(lop10_1) + parseFloat(lop10_2) + parseFloat(lop10_3);
      const diem11 = parseFloat(lop11_1) + parseFloat(lop11_2) + parseFloat(lop11_3);
      const diem12 = parseFloat(lop12_1) + parseFloat(lop12_2) + parseFloat(lop12_3);
      const diemTN = parseFloat(tn1) + parseFloat(tn2) + parseFloat(tn3);

      const response = await axios.post('http://10.106.44.82:3001/api/tinh-diem-hoc-luc', {
        diem10,
        diem11,
        diem12,
        diemTN,
      });

      setKetQua(response.data.diemHocLuc);
    } catch (error) {
      console.error('Lỗi khi gọi API:', error);
      Alert.alert('Lỗi', 'Không thể tính toán. Vui lòng kiểm tra dữ liệu hoặc kết nối.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tính Điểm Học Lực (qua API)</Text>

      <Text style={styles.subTitle}>Lớp 10:</Text>
      <ThreeInputs m1={lop10_1} m2={lop10_2} m3={lop10_3} set1={setLop10_1} set2={setLop10_2} set3={setLop10_3} />

      <Text style={styles.subTitle}>Lớp 11:</Text>
      <ThreeInputs m1={lop11_1} m2={lop11_2} m3={lop11_3} set1={setLop11_1} set2={setLop11_2} set3={setLop11_3} />

      <Text style={styles.subTitle}>Lớp 12:</Text>
      <ThreeInputs m1={lop12_1} m2={lop12_2} m3={lop12_3} set1={setLop12_1} set2={setLop12_2} set3={setLop12_3} />

      <Text style={styles.subTitle}>Thi tốt nghiệp THPT:</Text>
      <ThreeInputs m1={tn1} m2={tn2} m3={tn3} set1={setTN1} set2={setTN2} set3={setTN3} />

      <Button title="Tính điểm học lực" onPress={handleTinhAPI} />

      {ketQua && <Text style={styles.result}>✅ Điểm học lực: {ketQua}</Text>}
    </ScrollView>
  );
}

const ThreeInputs = ({ m1, m2, m3, set1, set2, set3 }) => (
  <View style={styles.row}>
    <TextInput style={styles.input} keyboardType="numeric" placeholder="Môn 1" value={m1} onChangeText={set1} />
    <TextInput style={styles.input} keyboardType="numeric" placeholder="Môn 2" value={m2} onChangeText={set2} />
    <TextInput style={styles.input} keyboardType="numeric" placeholder="Môn 3" value={m3} onChangeText={set3} />
  </View>
);

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  subTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  input: { width: '30%', borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6, backgroundColor: '#f9f9f9' },
  result: { marginTop: 20, fontSize: 18, color: 'green', textAlign: 'center' },
});
