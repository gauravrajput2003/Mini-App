import { useState } from 'react';
import { GestureHandlerRootView, PanGestureHandler } from 'react-native-gesture-handler';
import { View, StyleSheet } from 'react-native';

export const useDragDrop = () => {
    const [components, setComponents] = useState([]);

    const addComponent = (type, x, y) => {
        const newComponent = { id: Date.now(), type, x, y };
        setComponents(prev => [...prev, newComponent]);
    };

    const updateComponentPosition = (id, x, y) => {
        setComponents(prev => 
            prev.map(component => 
                component.id === id ? { ...component, x, y } : component
            )
        );
    };

    const handleDrop = (event, type) => {
        const { pageX, pageY } = event.nativeEvent;
        addComponent(type, pageX, pageY);
    };

    return {
        components,
        handleDrop,
        updateComponentPosition,
    };
};