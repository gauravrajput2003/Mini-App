import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { DroppedComponent } from '../types';
import RenderableComponent from './RenderableComponent';

interface CanvasProps {
  components: DroppedComponent[];
  onDrop: (type: string, x: number, y: number) => void;
  onComponentPress: (id: string) => void;
  onComponentMove?: (id: string, x: number, y: number) => void;
  onComponentSelect?: (id: string) => void;
  onComponentResize?: (id: string, width: number, height: number) => void;  // Add this
  selectedComponent?: string | null;
}

const Canvas: React.FC<CanvasProps> = ({ 
  components, 
  onDrop, 
  onComponentPress, 
  onComponentMove,
  onComponentSelect,
  onComponentResize,  // Add this
  selectedComponent 
}) => {
  
  console.log('Canvas rendering with components:', components.length);

  const testAddComponent = () => {
    console.log('Test button clicked - adding component');
    onDrop('button', 100, 100);
  };

  return (
    <View style={styles.container}>
      {/* Canvas Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🎨 Canvas</Text>
        <Text style={styles.subtitle}>
          {components.length} component{components.length !== 1 ? 's' : ''} on canvas
          {selectedComponent && ' • 1 selected'}
        </Text>
        <TouchableOpacity style={styles.testButton} onPress={testAddComponent}>
          <Text style={styles.testButtonText}>+ Add Test</Text>
        </TouchableOpacity>
      </View>
      
      {/* Drop Zone */}
      <View style={styles.canvas}>
        {components.map((component) => (
          <RenderableComponent
            key={component.id}
            component={component}
            onPress={() => onComponentPress(component.id)}
            onMove={onComponentMove}
            onSelect={onComponentSelect}
            onResize={onComponentResize}  // Add this
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#e9ecef',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#495057',
  },
  subtitle: {
    fontSize: 12,
    color: '#6c757d',
    flex: 1,
    marginLeft: 16,
  },
  testButton: {
    backgroundColor: '#dc3545',
    padding: 8,
    borderRadius: 4,
  },
  testButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  canvas: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#ffffff',
    backgroundImage: 'radial-gradient(circle, #ddd 1px, transparent 1px)',
    backgroundSize: '20px 20px',
  },
  emptyState: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -150 }, { translateY: -50 }],
    alignItems: 'center',
    width: 300,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default Canvas;