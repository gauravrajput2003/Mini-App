import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { DroppedComponent } from '../types';

interface PropertiesPanelProps {
  selectedComponent: DroppedComponent | null;
  onStyleChange: (componentId: string, styleProperty: string, value: any) => void;
  onClose: () => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ 
  selectedComponent, 
  onStyleChange, 
  onClose 
}) => {
  if (!selectedComponent) return null;

  const colors = [
    { name: 'Blue', value: '#007bff' },
    { name: 'Green', value: '#28a745' },
    { name: 'Red', value: '#dc3545' },
    { name: 'Yellow', value: '#ffc107' },
    { name: 'Purple', value: '#6f42c1' },
    { name: 'Orange', value: '#fd7e14' },
    { name: 'Pink', value: '#e83e8c' },
    { name: 'Teal', value: '#20c997' },
    { name: 'White', value: '#ffffff' },
    { name: 'Light', value: '#f8f9fa' },
    { name: 'Dark', value: '#343a40' },
    { name: 'Black', value: '#000000' },
  ];

  const borderWidths = [0, 1, 2, 3, 4, 5];
  const borderRadius = [0, 4, 8, 12, 16, 20, 24];
  const paddings = [0, 4, 8, 12, 16, 20, 24];

  const handleStyleChange = (property: string, value: any) => {
    onStyleChange(selectedComponent.id, property, value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎨 Properties</Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>×</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.componentName}>{selectedComponent.type.toUpperCase()}</Text>

        {/* Background Colors */}
        <Text style={styles.sectionTitle}>Background Color</Text>
        <View style={styles.colorGrid}>
          {colors.map((color) => (
            <TouchableOpacity
              key={color.value}
              style={[
                styles.colorButton,
                { backgroundColor: color.value },
                selectedComponent.style?.backgroundColor === color.value && styles.selectedColor
              ]}
              onPress={() => handleStyleChange('backgroundColor', color.value)}
            >
              {color.value === '#ffffff' && <Text style={styles.whiteColorBorder}>⬜</Text>}
            </TouchableOpacity>
          ))}
        </View>

        {/* Border Colors */}
        <Text style={styles.sectionTitle}>Border Color</Text>
        <View style={styles.colorGrid}>
          {colors.map((color) => (
            <TouchableOpacity
              key={`border-${color.value}`}
              style={[
                styles.colorButton,
                { backgroundColor: color.value },
                selectedComponent.style?.borderColor === color.value && styles.selectedColor
              ]}
              onPress={() => handleStyleChange('borderColor', color.value)}
            >
              {color.value === '#ffffff' && <Text style={styles.whiteColorBorder}>⬜</Text>}
            </TouchableOpacity>
          ))}
        </View>

        {/* Border Width */}
        <Text style={styles.sectionTitle}>Border Width</Text>
        <View style={styles.optionGrid}>
          {borderWidths.map((width) => (
            <TouchableOpacity
              key={width}
              style={[
                styles.optionButton,
                selectedComponent.style?.borderWidth === width && styles.selectedOption
              ]}
              onPress={() => handleStyleChange('borderWidth', width)}
            >
              <Text style={styles.optionText}>{width}px</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Border Radius */}
        <Text style={styles.sectionTitle}>Border Radius</Text>
        <View style={styles.optionGrid}>
          {borderRadius.map((radius) => (
            <TouchableOpacity
              key={radius}
              style={[
                styles.optionButton,
                { borderRadius: radius / 2 },
                selectedComponent.style?.borderRadius === radius && styles.selectedOption
              ]}
              onPress={() => handleStyleChange('borderRadius', radius)}
            >
              <Text style={styles.optionText}>{radius}px</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Padding */}
        <Text style={styles.sectionTitle}>Padding</Text>
        <View style={styles.optionGrid}>
          {paddings.map((padding) => (
            <TouchableOpacity
              key={padding}
              style={[
                styles.optionButton,
                selectedComponent.style?.padding === padding && styles.selectedOption
              ]}
              onPress={() => handleStyleChange('padding', padding)}
            >
              <Text style={styles.optionText}>{padding}px</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Shadow Toggle */}
        <Text style={styles.sectionTitle}>Shadow</Text>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            selectedComponent.style?.shadow && styles.toggleActive
          ]}
          onPress={() => handleStyleChange('shadow', !selectedComponent.style?.shadow)}
        >
          <Text style={[
            styles.toggleText,
            selectedComponent.style?.shadow && styles.toggleActiveText
          ]}>
            {selectedComponent.style?.shadow ? '✅ Shadow ON' : '❌ Shadow OFF'}
          </Text>
        </TouchableOpacity>

        {/* Quick Presets */}
        <Text style={styles.sectionTitle}>Quick Presets</Text>
        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => {
            handleStyleChange('backgroundColor', '#007bff');
            handleStyleChange('borderRadius', 8);
            handleStyleChange('padding', 12);
            handleStyleChange('shadow', true);
          }}
        >
          <Text style={styles.presetText}>🔵 Blue Theme</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => {
            handleStyleChange('backgroundColor', '#28a745');
            handleStyleChange('borderRadius', 16);
            handleStyleChange('padding', 16);
            handleStyleChange('shadow', true);
          }}
        >
          <Text style={styles.presetText}>🟢 Green Theme</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => {
            handleStyleChange('backgroundColor', '#ffffff');
            handleStyleChange('borderColor', '#dee2e6');
            handleStyleChange('borderWidth', 2);
            handleStyleChange('borderRadius', 12);
            handleStyleChange('padding', 20);
            handleStyleChange('shadow', false);
          }}
        >
          <Text style={styles.presetText}>⚪ Clean White</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 250,
    backgroundColor: '#ffffff',
    borderLeftWidth: 2,
    borderLeftColor: '#e9ecef',
    boxShadow: '-2px 0 4px rgba(0,0,0,0.1)',
  },
  header: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#495057',
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    fontSize: 20,
    color: '#6c757d',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  componentName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 16,
    textAlign: 'center',
    backgroundColor: '#e7f3ff',
    padding: 8,
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 8,
    marginTop: 16,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  colorButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#dee2e6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColor: {
    borderColor: '#007bff',
    borderWidth: 3,
    transform: [{ scale: 1.1 }],
  },
  whiteColorBorder: {
    fontSize: 16,
    opacity: 0.5,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  optionButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 4,
    padding: 8,
    minWidth: 50,
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  optionText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500',
  },
  toggleButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  toggleActive: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  toggleText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  toggleActiveText: {
    color: '#155724',
    fontWeight: 'bold',
  },
  presetButton: {
    backgroundColor: '#6f42c1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  presetText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default PropertiesPanel;