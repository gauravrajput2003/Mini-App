import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

interface DraggableElementProps {
  type: 'button' | 'text' | 'input' | 'image' | 'container' | 'card' | 'toggle' | 'slider' | 'icon' | 'select' | 'datepicker';
  label: string;
  icon: string;
  onDrop?: (type: string, x: number, y: number) => void;
}

const DraggableElement: React.FC<DraggableElementProps> = ({ type, label, icon, onDrop }) => {
  const [isDragging, setIsDragging] = useState(false);

  // Simplified drag - just use click for now to test the functionality
  const handlePress = () => {
    console.log(`🎯 Simple click/drag ${type}`);
    if (onDrop) {
      // Generate random position on canvas for testing
      const randomX = Math.random() * 300 + 50;
      const randomY = Math.random() * 200 + 50;
      console.log(`Adding ${type} at random position: (${randomX}, ${randomY})`);
      onDrop(type, randomX, randomY);
    } else {
      console.log('❌ onDrop function is missing!');
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.container, isDragging && styles.dragging]} 
      onPress={handlePress}
      onPressIn={() => setIsDragging(true)}
      onPressOut={() => setIsDragging(false)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.hint}>Click me!</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#dee2e6',
    alignItems: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    minHeight: 80,
    justifyContent: 'center',
    marginBottom: 12,
  },
  dragging: {
    backgroundColor: '#f0f0f0',
    transform: [{ scale: 1.05 }],
  },
  iconContainer: {
    marginBottom: 8,
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 4,
  },
  hint: {
    fontSize: 10,
    color: '#6c757d',
    fontStyle: 'italic',
  },
});

export default DraggableElement;