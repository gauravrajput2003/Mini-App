import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, Image, Switch, Slider } from 'react-native';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  runOnJS,
  withSpring,
} from 'react-native-reanimated';
import { DroppedComponent } from '../types';
import SimpleDatePicker from './SimpleDatePicker';
import ResizableContainer from './ResizableContainer';

interface RenderableComponentProps {
  component: DroppedComponent;
  onPress: () => void;
  onMove?: (id: string, x: number, y: number) => void;
  onSelect?: (id: string) => void;
  onResize?: (id: string, width: number, height: number) => void;
}

const RenderableComponent: React.FC<RenderableComponentProps> = ({ 
  component, 
  onPress, 
  onMove, 
  onSelect,
  onResize
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [selectValue, setSelectValue] = useState(component.props?.value || '');
  const [dateValue, setDateValue] = useState(component.props?.value || '');
  const [showSelectOptions, setShowSelectOptions] = useState(false);
  
  // Animated values for dragging
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  
  console.log('🎨 Rendering component:', component.type, 'at', component.x, component.y);

  // Handle moving the component
  const handleMove = (newX: number, newY: number) => {
    if (onMove) {
      onMove(component.id, newX, newY);
    }
  };

  const handleSelect = () => {
    setIsSelected(!isSelected);
    if (onSelect) {
      onSelect(component.id);
    }
  };

  const handleResize = (width: number, height: number) => {
    if (onResize) {
      onResize(component.id, width, height);
    }
  };

  const handleLongPress = () => {
    if (typeof window !== 'undefined') {
      if (window.confirm('Delete this component?')) {
        onPress();
      }
    } else {
      Alert.alert(
        'Delete Component',
        'Do you want to remove this component?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', onPress, style: 'destructive' },
        ]
      );
    }
  };

  // Gesture handler for dragging components on canvas (works for ALL components including resizable)
  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: () => {
      runOnJS(setIsDragging)(true);
    },
    
    onActive: (event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    },
    
    onEnd: (event) => {
      runOnJS(setIsDragging)(false);
      
      // Calculate new position
      const newX = component.x + event.translationX;
      const newY = component.y + event.translationY;
      
      // Reset animation values
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      
      // Update component position
      runOnJS(handleMove)(Math.max(0, newX), Math.max(0, newY));
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    opacity: isDragging ? 0.8 : 1,
  }), [translateX, translateY, isDragging]);

  // Generate component styles based on component.style
  const getComponentStyle = () => {
    const style = component.style || {};
    return {
      backgroundColor: style.backgroundColor || 'transparent',
      borderColor: style.borderColor || '#dee2e6',
      borderWidth: style.borderWidth || 0,
      borderRadius: style.borderRadius || 0,
      padding: style.padding || 0,
      margin: style.margin || 0,
      width: style.width || 'auto',
      height: style.height || 'auto',
      opacity: style.opacity || 1,
      ...(style.shadow && {
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      }),
    };
  };

  const renderComponent = () => {
    const componentStyle = getComponentStyle();
    
    switch (component.type) {
      case 'button':
        return (
          <TouchableOpacity 
            style={[styles.button, componentStyle]} 
            onLongPress={handleLongPress}
            onPress={handleSelect}
          >
            <Text style={styles.buttonText}>{component.props?.title || 'Button'}</Text>
          </TouchableOpacity>
        );
      
      case 'text':
        return (
          <TouchableOpacity 
            onLongPress={handleLongPress} 
            onPress={handleSelect}
            style={[styles.textContainer, componentStyle]}
          >
            <Text style={[styles.text, { color: component.props?.color || '#495057' }]}>
              {component.props?.text || 'Text'}
            </Text>
          </TouchableOpacity>
        );
      
      case 'input':
        return (
          <TouchableOpacity onLongPress={handleLongPress} onPress={handleSelect}>
            <TextInput
              style={[styles.input, componentStyle]}
              placeholder={component.props?.placeholder || 'Enter text...'}
              defaultValue=""
            />
          </TouchableOpacity>
        );

      case 'select':
        const selectOptions = component.props?.options || [
          { label: 'Select Gender', value: '' },
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
          { label: 'Other', value: 'other' },
        ];
        
        return (
          <TouchableOpacity onLongPress={handleLongPress} onPress={handleSelect}>
            <View style={[styles.selectContainer, componentStyle]}>
              <TouchableOpacity 
                style={styles.selectButton}
                onPress={() => setShowSelectOptions(!showSelectOptions)}
              >
                <Text style={styles.selectText}>
                  {selectValue ? selectOptions.find(opt => opt.value === selectValue)?.label : component.props?.placeholder || 'Select an option'}
                </Text>
                <Text style={styles.selectArrow}>{showSelectOptions ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              
              {showSelectOptions && (
                <View style={styles.selectOptions}>
                  {selectOptions.map((option) => (
                    <TouchableOpacity
                      key={option.value}
                      style={[
                        styles.selectOption,
                        selectValue === option.value && styles.selectedOption
                      ]}
                      onPress={() => {
                        setSelectValue(option.value);
                        setShowSelectOptions(false);
                      }}
                    >
                      <Text style={[
                        styles.selectOptionText,
                        selectValue === option.value && styles.selectedOptionText
                      ]}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </TouchableOpacity>
        );

      case 'datepicker':
        return (
          <View onTouchStart={(e) => e.stopPropagation()}>
            <SimpleDatePicker
              value={dateValue}
              onChange={(newDate) => {
                console.log('📅 Date changed to:', newDate);
                setDateValue(newDate);
              }}
              placeholder={component.props?.placeholder || 'Select your birth date'}
              label={component.props?.label || 'Date of Birth'}
              style={componentStyle}
            />
          </View>
        );

      case 'resizable-container':
        // ResizableContainer with dynamic background color
        return (
          <ResizableContainer
            width={component.width || component.style?.width || 600}
            height={component.height || component.style?.height || 600}
            backgroundColor={component.style?.backgroundColor || '#ffffff'}
            onResize={(width, height) => {
              console.log('📏 Container resized to:', width, 'x', height);
              handleResize(width, height);
            }}
            onLongPress={handleLongPress}
            onPress={handleSelect}
            style={{
              ...componentStyle,
              width: undefined,
              height: undefined,
            }}
          >
            {component.children && component.children.length > 0 ? (
              component.children.map((child) => (
                <View key={child.id} style={styles.childComponent}>
                  <Text style={styles.childText}>📦 {child.type}</Text>
                </View>
              ))
            ) : undefined}
          </ResizableContainer>
        );

      case 'image':
        return (
          <TouchableOpacity onLongPress={handleLongPress} onPress={handleSelect}>
            <View style={[styles.image, componentStyle]}>
              <Text style={styles.imagePlaceholder}>🖼️</Text>
              <Text style={styles.imageText}>Image</Text>
            </View>
          </TouchableOpacity>
        );

      case 'container':
        return (
          <TouchableOpacity 
            onLongPress={handleLongPress} 
            onPress={handleSelect}
            style={[styles.container, componentStyle]}
          >
            <Text style={styles.containerText}>📦 Container</Text>
          </TouchableOpacity>
        );

      case 'card':
        return (
          <TouchableOpacity 
            onLongPress={handleLongPress} 
            onPress={handleSelect}
            style={[styles.card, componentStyle]}
          >
            <Text style={styles.cardTitle}>Card Title</Text>
            <Text style={styles.cardContent}>Card content goes here...</Text>
          </TouchableOpacity>
        );

      case 'toggle':
        return (
          <TouchableOpacity onLongPress={handleLongPress} onPress={handleSelect}>
            <View style={[styles.toggleContainer, componentStyle]}>
              <Text style={styles.toggleLabel}>Toggle</Text>
              <Switch value={component.props?.value || false} />
            </View>
          </TouchableOpacity>
        );

      case 'slider':
        return (
          <TouchableOpacity onLongPress={handleLongPress} onPress={handleSelect}>
            <View style={[styles.sliderContainer, componentStyle]}>
              <Text style={styles.sliderLabel}>Slider</Text>
              <View style={styles.sliderTrack}>
                <View style={styles.sliderThumb} />
              </View>
            </View>
          </TouchableOpacity>
        );

      case 'icon':
        return (
          <TouchableOpacity 
            onLongPress={handleLongPress} 
            onPress={handleSelect}
            style={[styles.iconContainer, componentStyle]}
          >
            <Text style={styles.iconText}>{component.props?.icon || '⭐'}</Text>
          </TouchableOpacity>
        );
      
      default:
        return (
          <TouchableOpacity onLongPress={handleLongPress} onPress={handleSelect}>
            <Text>Unknown: {component.type}</Text>
          </TouchableOpacity>
        );
    }
  };

  // ALL components (including resizable container) now use the same gesture handler
  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View
        style={[
          styles.wrapper,
          {
            left: component.x,
            top: component.y,
          },
          animatedStyle,
          isDragging && styles.dragging,
          isSelected && styles.selected,
        ]}
      >
        {renderComponent()}
        <Text style={styles.deleteHint}>
          {isDragging ? 'Dragging...' : isSelected ? 'Selected' : component.type === 'resizable-container' ? 'Drag header • Resize handles • Long press to delete' : 'Drag • Long press to delete'}
        </Text>
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    zIndex: 10,
    cursor: 'grab',
  },
  dragging: {
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    cursor: 'grabbing',
    zIndex: 20,
  },
  selected: {
    boxShadow: '0 0 0 2px #007bff',
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  textContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 6,
    padding: 8,
  },
  text: {
    fontSize: 16,
    minWidth: 100,
  },
  input: {
    borderWidth: 2,
    borderColor: '#ced4da',
    padding: 12,
    minWidth: 200,
    backgroundColor: 'white',
    borderRadius: 6,
    fontSize: 16,
  },
  // Select styles
  selectContainer: {
    minWidth: 200,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#ced4da',
    borderRadius: 6,
    position: 'relative',
  },
  selectButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  selectText: {
    fontSize: 16,
    color: '#495057',
    flex: 1,
  },
  selectArrow: {
    fontSize: 12,
    color: '#6c757d',
  },
  selectOptions: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#ced4da',
    borderTopWidth: 0,
    borderRadius: 6,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    maxHeight: 150,
    zIndex: 1000,
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  selectOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  selectedOption: {
    backgroundColor: '#e7f3ff',
  },
  selectOptionText: {
    fontSize: 16,
    color: '#495057',
  },
  selectedOptionText: {
    color: '#007bff',
    fontWeight: 'bold',
  },
  image: {
    width: 150,
    height: 100,
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#dee2e6',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    fontSize: 32,
    marginBottom: 4,
  },
  imageText: {
    fontSize: 12,
    color: '#6c757d',
  },
  container: {
    minWidth: 200,
    minHeight: 100,
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#dee2e6',
    borderRadius: 8,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerText: {
    fontSize: 14,
    color: '#6c757d',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    minWidth: 200,
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#495057',
  },
  cardContent: {
    fontSize: 14,
    color: '#6c757d',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  toggleLabel: {
    marginRight: 12,
    fontSize: 16,
    color: '#495057',
  },
  sliderContainer: {
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
    minWidth: 150,
  },
  sliderLabel: {
    fontSize: 16,
    color: '#495057',
    marginBottom: 8,
  },
  sliderTrack: {
    height: 4,
    backgroundColor: '#dee2e6',
    borderRadius: 2,
    position: 'relative',
  },
  sliderThumb: {
    position: 'absolute',
    left: '50%',
    top: -6,
    width: 16,
    height: 16,
    backgroundColor: '#007bff',
    borderRadius: 8,
  },
  iconContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 32,
  },
  childComponent: {
    padding: 8,
    margin: 4,
    backgroundColor: 'rgba(0,123,255,0.1)',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#007bff',
  },
  childText: {
    fontSize: 12,
    color: '#007bff',
  },
  deleteHint: {
    fontSize: 9,
    color: '#6c757d',
    textAlign: 'center',
    marginTop: 4,
    fontStyle: 'italic',
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 2,
    borderRadius: 2,
  },
});

export default RenderableComponent;