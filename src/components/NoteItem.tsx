import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Note } from '../types';

type Props = {
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
};

export const NoteItem: React.FC<Props> = ({ note, onEdit, onDelete }) => {
  const formattedDate = new Date(note.date).toLocaleDateString();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.date}>{formattedDate}</Text>
      <Text style={styles.content}>{note.content}</Text>
      <View style={styles.buttons}>
        <Button title="Editar" onPress={onEdit} />
        <Button title="Excluir" onPress={onDelete} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddddddce',
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#ffffffbe',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  content: {
    marginBottom: 8,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
