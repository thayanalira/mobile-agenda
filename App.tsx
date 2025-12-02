import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, FlatList, View, Button, Modal, ActivityIndicator, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { fetchNotes, createNote, updateNote, deleteNote } from './src/api';
import { Note } from './src/types';
import { NoteItem } from './src/components/NoteItem';
import { NoteForm } from './src/components/NoteForm';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const data = await fetchNotes();
      setNotes(data);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao carregar tarefa');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleCreate = () => {
    setEditingNote(null);
    setModalVisible(true);
  };

  const handleSubmit = async (data: { title: string; content: string; date: string }) => {
    try {
      if (editingNote) {
        await updateNote(editingNote._id, data);
      } else {
        await createNote(data);
      }
      setModalVisible(false);
      setEditingNote(null);
      loadNotes();
    } catch (error) {
      Alert.alert('Erro', 'Falha ao salvar tarefa');
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNote(id);
      loadNotes();
    } catch (error) {
      Alert.alert('Erro', 'Falha ao excluir tarefa');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>Agenda de tarefas</Text>
        <Button title="Nova tarefa" onPress={handleCreate} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <NoteItem
              note={item}
              onEdit={() => handleEdit(item)}
              onDelete={() => handleDelete(item._id)}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<Text>Nenhuma tarefa cadastrada.</Text>}
        />
      )}

      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {editingNote ? 'Editar tarefa' : 'Nova tarefa'}
          </Text>
          <NoteForm
            initialNote={editingNote || undefined}
            onSubmit={handleSubmit}
            onCancel={() => {
              setModalVisible(false);
              setEditingNote(null);
            }}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 16,
  },
  modalContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
});
