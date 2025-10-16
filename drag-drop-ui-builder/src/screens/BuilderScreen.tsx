import React, { useState } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import Toolbox from '../components/Toolbox';
import Canvas from '../components/Canvas';
import PropertiesPanel from '../components/PropertiesPanel';
import { DroppedComponent } from '../types';

const BuilderScreen: React.FC = () => {
  const [components, setComponents] = useState<DroppedComponent[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  // Get the selected component object
  const selectedComponentData = components.find(comp => comp.id === selectedComponent);

  // Helper function to get default props
  const getDefaultProps = (type: string) => {
    switch (type) {
      case 'button':
        return { title: 'Button' };
      case 'text':
        return { text: 'Text', color: '#495057' };
      case 'input':
        return { placeholder: 'Enter text...' };
      case 'select':
        return { 
          placeholder: 'Select an option',
          options: [
            { label: 'Option 1', value: 'option1' },
            { label: 'Option 2', value: 'option2' },
          ]
        };
      case 'datepicker':
        return { 
          placeholder: 'Select date',
          label: 'Date'
        };
      case 'resizable-container':
        return { 
          title: 'Form Container',
          children: []
        };
      case 'toggle':
        return { value: false };
      case 'slider':
        return { value: 50, min: 0, max: 100 };
      case 'icon':
        return { icon: '⭐' };
      default:
        return {};
    }
  };

  // Helper function to get default styles
  const getDefaultStyle = (type: string) => {
    switch (type) {
      case 'button':
        return {
          backgroundColor: '#007bff',
          borderRadius: 8,
          padding: 12,
        };
      case 'text':
        return {
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: '#dee2e6',
          borderRadius: 6,
          padding: 8,
        };
      case 'input':
        return {
          borderWidth: 2,
          borderColor: '#ced4da',
          borderRadius: 6,
          padding: 12,
          backgroundColor: 'white',
        };
      case 'resizable-container':
        return {
          backgroundColor: '#ffffff',
          borderWidth: 3,
          borderColor: '#007bff',
          borderRadius: 16,
          width: 600,  // Only resizable-container gets 600px width
          height: 600, // Only resizable-container gets 600px height
        };
      default:
        return {
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: '#dee2e6',
          borderRadius: 6,
          padding: 8,
        };
    }
  };

  // Add resize handler
  const resizeComponent = (id: string, width: number, height: number) => {
    console.log('🔧 Resizing component:', id, 'to', width, 'x', height);
    setComponents(prev => 
      prev.map(comp => 
        comp.id === id 
          ? { 
              ...comp, 
              width: width,
              height: height,
              style: { 
                ...comp.style, 
                width: width, 
                height: height 
              } 
            }
          : comp
      )
    );
  };

  const addComponent = (type: string, x: number, y: number) => {
    console.log('Adding component:', type, 'at', x, y);
    
    const newComponent: DroppedComponent = {
      id: `${type}_${Date.now()}`,
      type: type as any,
      x: Math.max(10, x),
      y: Math.max(10, y),
      props: getDefaultProps(type),
      style: getDefaultStyle(type),
      ...(type === 'resizable-container' && { 
        width: 600,  // Only resizable-container gets 600px
        height: 600, // Only resizable-container gets 600px
        children: []
      }),
    };
    
    setComponents(prev => [...prev, newComponent]);
  };

  const moveComponent = (id: string, x: number, y: number) => {
    console.log('Moving component:', id, 'to', x, y);
    setComponents(prev => 
      prev.map(comp => 
        comp.id === id 
          ? { ...comp, x: Math.max(0, x), y: Math.max(0, y) }
          : comp
      )
    );
  };

  const selectComponent = (id: string) => {
    setSelectedComponent(selectedComponent === id ? null : id);
  };

  // New function to update component styles
  const updateComponentStyle = (componentId: string, styleProperty: string, value: any) => {
    console.log('Updating style:', componentId, styleProperty, value);
    setComponents(prev => 
      prev.map(comp => 
        comp.id === componentId 
          ? { 
              ...comp, 
              style: { 
                ...comp.style, 
                [styleProperty]: value 
              } 
            }
          : comp
      )
    );
  };

  const removeComponent = (id: string) => {
    console.log('Removing component:', id);
    setComponents(prev => prev.filter(comp => comp.id !== id));
    if (selectedComponent === id) {
      setSelectedComponent(null);
    }
  };

  const exportLayout = () => {
    console.log('Layout JSON:', JSON.stringify(components, null, 2));
    if (typeof window !== 'undefined') {
      alert(`Layout exported! Check console. Components: ${components.length}`);
    } else {
      Alert.alert('Layout Exported', `Check console for JSON output. Components: ${components.length}`);
    }
  };

  return (
    <View style={styles.container}>
      <Toolbox onExport={exportLayout} onDrop={addComponent} />
      
      <Canvas
        components={components}
        onDrop={addComponent}
        onComponentPress={removeComponent}
        onComponentMove={moveComponent}
        onComponentSelect={selectComponent}
        onComponentResize={resizeComponent}
        selectedComponent={selectedComponent}
      />
      
      {/* Properties Panel - appears when a component is selected */}
      {selectedComponentData && (
        <PropertiesPanel
          selectedComponent={selectedComponentData}
          onStyleChange={updateComponentStyle}
          onClose={() => setSelectedComponent(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
});

export default BuilderScreen;