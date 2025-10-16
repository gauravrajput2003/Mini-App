import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import DraggableElement from './DraggableElement';
import { ToolboxItem } from '../types';

interface ToolboxProps {
  onExport: () => void;
  onDrop: (type: string, x: number, y: number) => void;
}

const Toolbox: React.FC<ToolboxProps> = ({ onExport, onDrop }) => {
  const [activeCategory, setActiveCategory] = useState<'basic' | 'layout' | 'input' | 'media'>('layout');

  const toolboxItems: ToolboxItem[] = [
    // Basic Components
    { type: 'button', label: 'Button', icon: '🔘', category: 'basic' },
    { type: 'text', label: 'Text', icon: '📝', category: 'basic' },
    { type: 'icon', label: 'Icon', icon: '⭐', category: 'basic' },
    
    // Layout Components
    { type: 'resizable-container', label: 'Resizable Box', icon: '📦', category: 'layout' },
    { type: 'container', label: 'Container', icon: '🗃️', category: 'layout' },
    { type: 'card', label: 'Card', icon: '🃏', category: 'layout' },
    
    // Input Components
    { type: 'input', label: 'Text Input', icon: '✏️', category: 'input' },
    { type: 'select', label: 'Select', icon: '📋', category: 'input' },
    { type: 'datepicker', label: 'Date Picker', icon: '📅', category: 'input' },
    { type: 'toggle', label: 'Toggle', icon: '🔘', category: 'input' },
    { type: 'slider', label: 'Slider', icon: '🎚️', category: 'input' },
    
    // Media Components
    { type: 'image', label: 'Image', icon: '🖼️', category: 'media' },
  ];

  const categories = [
    { key: 'basic', label: 'Basic', icon: '🔧' },
    { key: 'layout', label: 'Layout', icon: '📐' },
    { key: 'input', label: 'Input', icon: '⌨️' },
    { key: 'media', label: 'Media', icon: '🎨' },
  ];

  const filteredItems = toolboxItems.filter(item => item.category === activeCategory);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧰 Components</Text>
      
      {/* Category Tabs */}
      <View style={styles.categoryTabs}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.categoryTab,
              activeCategory === category.key && styles.activeCategoryTab
            ]}
            onPress={() => setActiveCategory(category.key as any)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={[
              styles.categoryLabel,
              activeCategory === category.key && styles.activeCategoryLabel
            ]}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {/* Components List */}
      <ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
        {filteredItems.map((item) => (
          <DraggableElement
            key={item.type}
            type={item.type}
            label={item.label}
            icon={item.icon}
            onDrop={onDrop}
          />
        ))}
      </ScrollView>
      
      {/* Export Button */}
      <TouchableOpacity style={styles.exportButton} onPress={onExport}>
        <Text style={styles.exportText}>📤 Export JSON</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 220,
    backgroundColor: '#f8f9fa',
    borderRightWidth: 2,
    borderRightColor: '#e9ecef',
    padding: 16,
    boxShadow: '2px 0 4px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#495057',
    textAlign: 'center',
  },
  categoryTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 4,
  },
  categoryTab: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#dee2e6',
    minWidth: 45,
  },
  activeCategoryTab: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  categoryIcon: {
    fontSize: 12,
    marginBottom: 2,
  },
  categoryLabel: {
    fontSize: 8,
    color: '#6c757d',
    textAlign: 'center',
  },
  activeCategoryLabel: {
    color: 'white',
    fontWeight: 'bold',
  },
  itemsContainer: {
    flex: 1,
  },
  exportButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  exportText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Toolbox;