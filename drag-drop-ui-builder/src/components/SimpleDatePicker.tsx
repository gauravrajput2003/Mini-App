import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

interface SimpleDatePickerProps {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
  label?: string;
  style?: any;
}

const SimpleDatePicker: React.FC<SimpleDatePickerProps> = ({ 
  value, 
  onChange, 
  placeholder = 'Click to select date', 
  label = 'Date of Birth',
  style 
}) => {
  const [selectedDate, setSelectedDate] = useState(value || '');

  const openDatePicker = () => {
    console.log('📅 Date picker clicked!');
    
    if (typeof window !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'date';
      input.value = selectedDate;
      
      input.onchange = (e: any) => {
        const newDate = e.target.value;
        console.log('📅 Date selected:', newDate);
        setSelectedDate(newDate);
        onChange(newDate);
        document.body.removeChild(input);
      };
      
      input.style.position = 'absolute';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.click();
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return placeholder;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.dateButton} onPress={openDatePicker}>
        <Text style={[styles.dateText, !selectedDate && styles.placeholder]}>
          {formatDate(selectedDate)}
        </Text>
        <Text style={styles.icon}>📅</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ced4da',
    padding: 12,
    minWidth: 200,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 8,
  },
  dateButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  dateText: {
    fontSize: 16,
    color: '#495057',
  },
  placeholder: {
    color: '#6c757d',
    fontStyle: 'italic',
  },
  icon: {
    fontSize: 18,
  },
});

export default SimpleDatePicker;