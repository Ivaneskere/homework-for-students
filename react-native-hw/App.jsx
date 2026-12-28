import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  SafeAreaView
} from 'react-native';

export default function App() {
  const [limit, setLimit] = useState('5');
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function fetchTasks(count) {
    const number = Number(count);

    if (!Number.isInteger(number) || number <= 0) {
      setError('Please enter a positive integer');
      return;
    }

    setLoading(true);
    setError('');
    setTasks([]);

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos?_limit=${number}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks('5');
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>React Native Homework</Text>

      <Text style={styles.label}>Number of tasks:</Text>

      <TextInput
        style={styles.input}
        value={limit}
        onChangeText={setLimit}
        keyboardType="numeric"
        placeholder="Enter number of tasks"
      />

      <Button
        title="Load tasks"
        onPress={() => fetchTasks(limit)}
        disabled={loading}
      />

      {loading && (
        <Text style={styles.message}>Loading...</Text>
      )}

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <FlatList
        style={styles.list}
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.task}>
            <Text style={styles.taskTitle}>
              {item.id}. {item.title}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#f5f5f5'
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24
  },
  label: {
    fontSize: 16,
    marginBottom: 8
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    fontSize: 16
  },
  message: {
    textAlign: 'center',
    marginTop: 16
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 16
  },
  list: {
    marginTop: 20
  },
  task: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  taskTitle: {
    fontSize: 16
  }
});