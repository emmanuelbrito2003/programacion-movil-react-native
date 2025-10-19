import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [wasReset, setWasReset] = useState(true); // inicia en true para que el 0 sea negro al inicio

  // Acciones de sumar, restar, reiniciar
  const increment = () => {
    setCount(prev => prev + 1);
    setWasReset(false);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
    setWasReset(false);
  };

  const reset = () => {
    setCount(0);
    setWasReset(true);
  };

  // Color del número según el valor actual
  // - 0 con reinicio en negro
  // - > 0 verde
  // - < 0 rojo 
  const counterStyle = {
    fontSize: 100,
    color: count === 0 && wasReset ? '#111827' : (count > 0 ? '#10B981' : '#EF4444')
  } as const;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Contador</Text>
      <Text style={styles.subtitle}>Presiona los botones para cambiar el valor</Text>

      <View style={styles.counterContainer}>
        <Text style={counterStyle}>{count}</Text>
      </View>

      <View style={styles.rowButtons}>
        <TouchableOpacity
          onPress={increment}
          style={[styles.actionButton, styles.incrementButton]}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Incrementar"
        >
          <Text style={styles.actionText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={decrement}
          style={[styles.actionButton, styles.decrementButton]}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Decrementar"
        >
          <Text style={styles.actionText}>-</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={reset}
        style={[styles.resetButton]}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Reiniciar"
      >
        <Text style={styles.resetButtonText}>Reiniciar</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Emmanuel Brito</Text>
        <Text style={styles.footerText}>7B</Text>
        <Text style={styles.footerText}>Programación movil</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#0000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.10,
    shadowRadius: 20,
    elevation: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 32,
    textAlign: 'center',
  },
  counterContainer: {
    marginBottom: 28,
    minHeight: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowButtons: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 10,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  incrementButton: {
    backgroundColor: '#10B981',
  },
  decrementButton: {
    backgroundColor: '#EF4444',
  },
  actionText: {
    fontSize: 40,
    color: 'white',
    fontWeight: 'bold',
    lineHeight: 40,
  },
  resetButton: {
    width: 160,
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#E5E7EB', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButtonText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 8,
    alignItems: 'center',
  },
  footerText: {
    color: '#6B7280',
    fontSize: 14,
  },
});
