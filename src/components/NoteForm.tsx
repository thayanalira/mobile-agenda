import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import { Note } from '../types';

type Props = {
  initialNote?: Partial<Note>;
  onSubmit: (data: { title: string; content: string; date: string }) => void;
  onCancel?: () => void;
};

export const NoteForm: React.FC<Props> = ({ initialNote, onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || '');
      setContent(initialNote.content || '');
      setDate(initialNote.date ? new Date(initialNote.date).toISOString().substring(0, 10) : '');
    }
  }, [initialNote]);

  const handleSubmit = () => {
    const today = new Date().toISOString().substring(0, 10);
    onSubmit({
      title,
      content,
      date: date || today,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        placeholder="Título da tarefa..."
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Observação</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Digite alguma observação da tarefa..."
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Text style={styles.label}>Data (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        placeholder="2025-11-18"
        value={date}
        onChangeText={setDate}
      />

      <View style={styles.buttons}>
        <Button title="Salvar" onPress={handleSubmit} />
        {onCancel && <Button title="Cancelar" onPress={onCancel} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccccccc8',
    borderRadius: 4,
    padding: 8,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
});
