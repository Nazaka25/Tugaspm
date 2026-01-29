import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import {
  Appbar,
  Button,
  Checkbox,
  Dialog,
  List,
  Portal,
  Surface,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

type Student = {
  id: string;
  name: string;
  class: string;
  major: string;
  completed: boolean;
};

export default function TodoPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [major, setMajor] = useState("");
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editClass, setEditClass] = useState("");
  const [editMajor, setEditMajor] = useState("");

  async function loadStudents() {
    const storedStudents = await AsyncStorage.getItem("students");
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    }
    setLoading(false);
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function addStudent() {
    if (!name.trim() || !studentClass.trim() || !major.trim()) {
      alert("Semua field harus diisi!");
      return;
    }
    const newStudent: Student = {
      id: Math.random().toString(),
      name: name,
      class: studentClass,
      major: major,
      completed: false,
    };
    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    setName("");
    setStudentClass("");
    setMajor("");
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  }

  async function deleteStudent(id: string) {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  }

  async function toggleStudent(id: string) {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, completed: !student.completed }
        : student,
    );
    setStudents(updatedStudents);
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  }

  async function editStudent() {
    if (!editId) {
      return;
    }
    if (!editName.trim() || !editClass.trim() || !editMajor.trim()) {
      alert("Semua field harus diisi!");
      return;
    }
    const updatedStudents = students.map((student) =>
      student.id === editId
        ? { ...student, name: editName, class: editClass, major: editMajor }
        : student,
    );
    setStudents(updatedStudents);
    setVisible(false);
    setEditId(null);
    setEditName("");
    setEditClass("");
    setEditMajor("");
    await AsyncStorage.setItem("students", JSON.stringify(updatedStudents));
  }

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-b from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Appbar.Header style={{ backgroundColor: "#2563eb" }}>
        <Appbar.Content
          title="📚 Data Siswa"
          titleStyle={{
            fontSize: 26,
            fontWeight: "800",
            color: "white",
            letterSpacing: 0.5,
          }}
        />
      </Appbar.Header>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, gap: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Form Input */}
        <Surface
          style={{
            padding: 24,
            elevation: 8,
            borderRadius: 20,
            backgroundColor: "#ffffff",
          }}
        >
          <View style={{ gap: 16 }}>
            <View style={{ marginBottom: 8 }}>
              <View
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  marginBottom: 12,
                  color: "#1f2937",
                }}
              >
                ✏️ Tambah Data Siswa Baru
              </View>
            </View>
            <TextInput
              value={name}
              label="👤 Nama Siswa"
              onChangeText={setName}
              mode="outlined"
              style={{ backgroundColor: "#f9fafb" }}
              outlineStyle={{ borderRadius: 12 }}
              activeOutlineColor="#2563eb"
            />
            <TextInput
              value={studentClass}
              label="🏫 Kelas"
              onChangeText={setStudentClass}
              mode="outlined"
              style={{ backgroundColor: "#f9fafb" }}
              outlineStyle={{ borderRadius: 12 }}
              activeOutlineColor="#2563eb"
            />
            <TextInput
              value={major}
              label="🎓 Jurusan"
              onChangeText={setMajor}
              mode="outlined"
              style={{ backgroundColor: "#f9fafb" }}
              outlineStyle={{ borderRadius: 12 }}
              activeOutlineColor="#2563eb"
            />
            <Button
              mode="contained"
              onPress={addStudent}
              style={{
                paddingVertical: 10,
                borderRadius: 12,
                backgroundColor: "#2563eb",
              }}
              labelStyle={{
                fontSize: 16,
                fontWeight: "700",
                letterSpacing: 0.5,
              }}
            >
              + Tambah Siswa
            </Button>
          </View>
        </Surface>

        {/* List Siswa */}
        {students.length === 0 ? (
          <Surface
            style={{
              padding: 60,
              elevation: 4,
              borderRadius: 20,
              alignItems: "center",
              backgroundColor: "#ffffff",
              borderWidth: 2,
              borderColor: "#e5e7eb",
              borderStyle: "dashed",
            }}
          >
            <View style={{ alignItems: "center", gap: 12 }}>
              <View style={{ fontSize: 48 }}>📭</View>
              <View style={{ alignItems: "center" }}>
                <View
                  style={{
                    fontSize: 20,
                    fontWeight: "800",
                    color: "#1f2937",
                    textAlign: "center",
                  }}
                >
                  Belum Ada Data
                </View>
                <View
                  style={{
                    fontSize: 14,
                    color: "#6b7280",
                    marginTop: 8,
                    textAlign: "center",
                  }}
                >
                  Mulai dengan menambahkan data siswa baru
                </View>
              </View>
            </View>
          </Surface>
        ) : (
          <View>
            <View style={{ marginBottom: 12 }}>
              <View
                style={{ fontSize: 18, fontWeight: "700", color: "#1f2937" }}
              >
                📋 Daftar Siswa ({students.length})
              </View>
            </View>
            {students.map((student) => (
              <Surface
                key={student.id}
                style={{
                  marginBottom: 12,
                  borderRadius: 16,
                  elevation: 3,
                  overflow: "hidden",
                  backgroundColor: student.completed ? "#f0fdf4" : "#ffffff",
                  borderLeftWidth: 4,
                  borderLeftColor: student.completed ? "#22c55e" : "#2563eb",
                }}
              >
                <List.Item
                  title={student.name}
                  titleStyle={{
                    fontSize: 16,
                    fontWeight: "700",
                    color: student.completed ? "#6b7280" : "#1f2937",
                    textDecorationLine: student.completed
                      ? "line-through"
                      : "none",
                  }}
                  description={`${student.class} • ${student.major}`}
                  descriptionNumberOfLines={2}
                  descriptionStyle={{
                    color: student.completed ? "#9ca3af" : "#6b7280",
                    fontSize: 13,
                    marginTop: 4,
                  }}
                  left={(props: any) => (
                    <Checkbox
                      status={student.completed ? "checked" : "unchecked"}
                      onPress={() => toggleStudent(student.id)}
                      color="#2563eb"
                    />
                  )}
                  right={(props: any) => (
                    <View
                      style={{
                        flexDirection: "row",
                        gap: 8,
                        paddingRight: 8,
                        alignItems: "center",
                      }}
                    >
                      <Button
                        mode="outlined"
                        compact
                        onPress={() => {
                          setEditId(student.id);
                          setEditName(student.name);
                          setEditClass(student.class);
                          setEditMajor(student.major);
                          setVisible(true);
                        }}
                        style={{ borderRadius: 8, borderColor: "#2563eb" }}
                        textColor="#2563eb"
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        mode="outlined"
                        compact
                        textColor="#ef4444"
                        onPress={() => deleteStudent(student.id)}
                        style={{ borderRadius: 8, borderColor: "#ef4444" }}
                      >
                        🗑️ Hapus
                      </Button>
                    </View>
                  )}
                />
              </Surface>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Edit Dialog */}
      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title
            style={{ fontSize: 22, fontWeight: "800", color: "#1f2937" }}
          >
            ✏️ Edit Data Siswa
          </Dialog.Title>
          <Dialog.Content style={{ gap: 16 }}>
            <TextInput
              label="👤 Nama Siswa"
              mode="outlined"
              value={editName}
              onChangeText={setEditName}
              style={{ backgroundColor: "#f9fafb" }}
              outlineStyle={{ borderRadius: 12 }}
              activeOutlineColor="#2563eb"
            />
            <TextInput
              label="🏫 Kelas"
              mode="outlined"
              value={editClass}
              onChangeText={setEditClass}
              style={{ backgroundColor: "#f9fafb" }}
              outlineStyle={{ borderRadius: 12 }}
              activeOutlineColor="#2563eb"
            />
            <TextInput
              label="🎓 Jurusan"
              mode="outlined"
              value={editMajor}
              onChangeText={setEditMajor}
              style={{ backgroundColor: "#f9fafb" }}
              outlineStyle={{ borderRadius: 12 }}
              activeOutlineColor="#2563eb"
            />
          </Dialog.Content>
          <Dialog.Actions
            style={{ paddingHorizontal: 16, paddingBottom: 16, gap: 8 }}
          >
            <Button
              onPress={() => setVisible(false)}
              mode="outlined"
              style={{ flex: 1, borderColor: "#9ca3af" }}
            >
              Batal
            </Button>
            <Button
              mode="contained"
              onPress={editStudent}
              style={{ flex: 1, backgroundColor: "#2563eb" }}
            >
              💾 Simpan
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}
