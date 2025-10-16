import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
  label?: string;
  style?: any;
}

const DatePicker: React.FC<DatePickerProps> = ({ 
  value, 
  onChange, 
  placeholder = 'Select date', 
  label = 'Date',
  style 
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(value || '');

  // Generate years (from 1900 to current year)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i);
  
  // Generate months
  const months = [
    { name: 'January', value: '01' },
    { name: 'February', value: '02' },
    { name: 'March', value: '03' },
    { name: 'April', value: '04' },
    { name: 'May', value: '05' },
    { name: 'June', value: '06' },
    { name: 'July', value: '07' },
    { name: 'August', value: '08' },
    { name: 'September', value: '09' },
    { name: 'October', value: '10' },
    { name: 'November', value: '11' },
    { name: 'December', value: '12' },
  ];

  // Generate days (1-31)
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString().padStart(2, '0'));

  const [selectedYear, setSelectedYear] = useState(
    selectedDate ? selectedDate.split('-')[0] : currentYear.toString()
  );
  const [selectedMonth, setSelectedMonth] = useState(
    selectedDate ? selectedDate.split('-')[1] : '01'
  );
  const [selectedDay, setSelectedDay] = useState(
    selectedDate ? selectedDate.split('-')[2] : '01'
  );

  const handleDateSelect = () => {
    const newDate = `${selectedYear}-${selectedMonth}-${selectedDay}`;
    setSelectedDate(newDate);
    onChange(newDate);
    setShowPicker(false);
  };

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) return placeholder;
    try {
      const date = new Date(dateString + 'T00:00:00'); // Add time to avoid timezone issues
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return placeholder;
    }
  };

  // For web, try to use HTML5 date input, fallback to custom picker
  const openDatePicker = () => {
    if (typeof window !== 'undefined') {
      try {
        const input = document.createElement('input');
        input.type = 'date';
        input.value = selectedDate;
        input.style.position = 'absolute';
        input.style.left = '-9999px';
        input.style.opacity = '0';
        
        input.onchange = (e: any) => {
          const newDate = e.target.value;
          if (newDate) {
            setSelectedDate(newDate);
            onChange(newDate);
          }
          document.body.removeChild(input);
        };
        
        input.onblur = () => {
          setTimeout(() => {
            if (document.body.contains(input)) {
              document.body.removeChild(input);
            }
          }, 100);
        };
        
        document.body.appendChild(input);
        input.focus();
        input.click();
      } catch (error) {
        console.log('HTML5 date picker failed, using custom picker');
        setShowPicker(true);
      }
    } else {
      // For mobile, show custom picker
      setShowPicker(true);
    }
  };

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <TouchableOpacity 
        style={styles.dateButton}
        onPress={openDatePicker}
      >
        <Text style={[
          styles.dateText, 
          !selectedDate && styles.placeholderText
        ]}>
          {formatDisplayDate(selectedDate)}
        </Text>
        <Text style={styles.calendarIcon}>📅</Text>
      </TouchableOpacity>

      {/* Custom Date Picker Modal */}
      <Modal
        visible={showPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.pickerContainer}>
            <View style={styles.pickerHeader}>
              <Text style={styles.pickerTitle}>Select Date</Text>
              <TouchableOpacity onPress={() => setShowPicker(false)}>
                <Text style={styles.closeButton}>×</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.pickersRow}>
              {/* Month Picker */}
              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Month</Text>
                <ScrollView style={styles.picker} showsVerticalScrollIndicator={false}>
                  {months.map((month) => (
                    <TouchableOpacity
                      key={month.value}
                      style={[
                        styles.pickerOption,
                        selectedMonth === month.value && styles.selectedOption
                      ]}
                      onPress={() => setSelectedMonth(month.value)}
                    >
                      <Text style={[
                        styles.pickerOptionText,
                        selectedMonth === month.value && styles.selectedOptionText
                      ]}>
                        {month.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Day Picker */}
              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Day</Text>
                <ScrollView style={styles.picker} showsVerticalScrollIndicator={false}>
                  {days.map((day) => (
                    <TouchableOpacity
                      key={day}
                      style={[
                        styles.pickerOption,
                        selectedDay === day && styles.selectedOption
                      ]}
                      onPress={() => setSelectedDay(day)}
                    >
                      <Text style={[
                        styles.pickerOptionText,
                        selectedDay === day && styles.selectedOptionText
                      ]}>
                        {day}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Year Picker */}
              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Year</Text>
                <ScrollView style={styles.picker} showsVerticalScrollIndicator={false}>
                  {years.map((year) => (
                    <TouchableOpacity
                      key={year}
                      style={[
                        styles.pickerOption,
                        selectedYear === year.toString() && styles.selectedOption
                      ]}
                      onPress={() => setSelectedYear(year.toString())}
                    >
                      <Text style={[
                        styles.pickerOptionText,
                        selectedYear === year.toString() && styles.selectedOptionText
                      ]}>
                        {year}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={styles.pickerActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowPicker(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.selectButton}
                onPress={handleDateSelect}
              >
                <Text style={styles.selectButtonText}>Select Date</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minWidth: 200,
  },
  label: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
    fontWeight: '500',
  },
  dateButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ced4da',
    minHeight: 48,
  },
  dateText: {
    fontSize: 16,
    color: '#495057',
    flex: 1,
  },
  placeholderText: {
    color: '#6c757d',
    fontStyle: 'italic',
  },
  calendarIcon: {
    fontSize: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  pickerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#495057',
  },
  closeButton: {
    fontSize: 24,
    color: '#6c757d',
    fontWeight: 'bold',
  },
  pickersRow: {
    flexDirection: 'row',
    gap: 10,
    height: 200,
  },
  pickerColumn: {
    flex: 1,
  },
  pickerLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 8,
    textAlign: 'center',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 6,
    maxHeight: 150,
  },
  pickerOption: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  selectedOption: {
    backgroundColor: '#007bff',
  },
  pickerOptionText: {
    fontSize: 14,
    color: '#495057',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: 'white',
    fontWeight: 'bold',
  },
  pickerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#6c757d',
    borderRadius: 6,
  },
  cancelButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  selectButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#007bff',
    borderRadius: 6,
  },
  selectButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default DatePicker;