import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Text, TextInput } from "react-native";
import { useState, useEffect } from "react"; 
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function IndexPage() {
  const [nama, setNama] = useState("");
  const [umur, setUmur] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");

  async function storeData() {
    const data = { nama, umur, kelas, jurusan };
    await AsyncStorage.setItem("userData", JSON.stringify(data));
  }

  async function removeData() {
    await AsyncStorage.removeItem("userData");
    setNama("");
    setUmur("");
    setKelas("");
    setJurusan("");
  }

  async function getData() {
    const value = await AsyncStorage.getItem("userData");
    if (value !== null) {
      const data = JSON.parse(value);
      setNama(data.nama || "");
      setUmur(data.umur || "");
      setKelas(data.kelas || "");
      setJurusan(data.jurusan || "");
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <SafeAreaView>
      <Text>Nama: {nama}</Text>
      <TextInput placeholder="Masukkan nama" value={nama} onChangeText={setNama} />

      <Text>Umur: {umur}</Text>
      <TextInput placeholder="Masukkan umur" value={umur} onChangeText={setUmur} />

      <Text>Kelas: {kelas}</Text>
      <TextInput placeholder="Masukkan kelas" value={kelas} onChangeText={setKelas} />

      <Text>Jurusan: {jurusan}</Text>
      <TextInput placeholder="Masukkan jurusan" value={jurusan} onChangeText={setJurusan} />

      <Button title="Simpan" onPress={storeData} />
      <Button title="Hapus" onPress={removeData} />
      <Button title="Ambil" onPress={getData} />
    </SafeAreaView>
  );
}