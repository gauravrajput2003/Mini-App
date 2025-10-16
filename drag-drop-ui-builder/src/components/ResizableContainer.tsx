import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

interface ResizableContainerProps {
  width?: number;
  height?: number;
  backgroundColor?: string;
  onResize?: (width: number, height: number) => void;
  onLongPress?: () => void;
  onPress?: () => void;
  children?: React.ReactNode;
  style?: any;
}

const ResizableContainer: React.FC<ResizableContainerProps> = ({
  width: initialWidth = 600,
  height: initialHeight = 600,
  backgroundColor = '#ffffff',
  onResize,
  onLongPress,
  onPress,
  children,
  style
}) => {
  const [containerWidth, setContainerWidth] = useState(initialWidth);
  const [containerHeight, setContainerHeight] = useState(initialHeight);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeType, setResizeType] = useState<'corner' | 'width' | 'height' | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const startPos = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleResize = (newWidth: number, newHeight: number) => {
    const minWidth = 200;
    const minHeight = 200;
    const maxWidth = 1200;
    const maxHeight = 1000;

    const finalWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
    const finalHeight = Math.max(minHeight, Math.min(maxHeight, newHeight));

    setContainerWidth(finalWidth);
    setContainerHeight(finalHeight);
    
    if (onResize) {
      onResize(finalWidth, finalHeight);
    }
  };

  // Mouse handlers for web
  const handleMouseDown = (e: any, type: 'corner' | 'width' | 'height') => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsResizing(true);
    setResizeType(type);
    
    startPos.current = {
      x: e.clientX,
      y: e.clientY,
      width: containerWidth,
      height: containerHeight
    };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startPos.current.x;
      const deltaY = moveEvent.clientY - startPos.current.y;

      let newWidth = startPos.current.width;
      let newHeight = startPos.current.height;

      switch (type) {
        case 'corner':
          newWidth = startPos.current.width + deltaX;
          newHeight = startPos.current.height + deltaY;
          break;
        case 'width':
          newWidth = startPos.current.width + deltaX;
          break;
        case 'height':
          newHeight = startPos.current.height + deltaY;
          break;
      }

      handleResize(newWidth, newHeight);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      setResizeType(null);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <View
      ref={containerRef as any}
      style={[
        styles.container,
        {
          width: containerWidth,
          height: containerHeight,
          backgroundColor: backgroundColor, // Dynamic background color
        },
        style,
        isResizing && styles.resizing
      ]}
    >
      {/* Container Header */}
      <TouchableOpacity 
        style={styles.header}
        onPress={onPress}
        onLongPress={onLongPress}
      >
        <View style={styles.headerLeft}>
          <Text style={styles.headerIcon}>🏗️</Text>
          <Text style={styles.headerText}>Form Container</Text>
        </View>
        <Text style={styles.sizeText}>{Math.round(containerWidth)} × {Math.round(containerHeight)}</Text>
      </TouchableOpacity>

      {/* Container Content Area - Clean empty space */}
      <View style={[styles.content, { backgroundColor: backgroundColor }]}>
        {children}
      </View>

      {/* Resize Handles using HTML div elements for proper mouse handling */}
      
      {/* Bottom-right corner resize handle */}
      <div
        style={{
          position: 'absolute',
          bottom: -3,
          right: -3,
          width: 24,
          height: 24,
          backgroundColor: '#007bff',
          borderRadius: 6,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'nw-resize',
          zIndex: 10,
          border: '2px solid white',
          boxShadow: '0 4px 12px rgba(0, 123, 255, 0.3)',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'corner')}
        title="Resize width and height"
      >
        <Text style={styles.resizeIconText}>⤡</Text>
      </div>

      {/* Right edge resize handle */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          right: -4,
          width: 8,
          height: containerHeight - 80,
          backgroundColor: '#007bff',
          cursor: 'ew-resize',
          opacity: 0.8,
          borderRadius: 4,
          zIndex: 5,
        }}
        onMouseDown={(e) => handleMouseDown(e, 'width')}
        title="Resize width"
      />

      {/* Bottom edge resize handle */}
      <div
        style={{
          position: 'absolute',
          bottom: -4,
          left: 40,
          width: containerWidth - 80,
          height: 8,
          backgroundColor: '#007bff',
          cursor: 'ns-resize',
          opacity: 0.8,
          borderRadius: 4,
          zIndex: 5,
        }}
        onMouseDown={(e) => handleMouseDown(e, 'height')}
        title="Resize height"
      />

      {/* Cool resize status indicator */}
      {isResizing && (
        <View style={styles.resizeIndicator}>
          <Text style={styles.resizeIndicatorText}>
            🔧 Resizing {resizeType}: {Math.round(containerWidth)} × {Math.round(containerHeight)}
          </Text>
        </View>
      )}

      {/* Cool corner indicators */}
      <View style={styles.cornerIndicators}>
        <View style={[styles.cornerIndicator, styles.topLeft]} />
        <View style={[styles.cornerIndicator, styles.topRight]} />
        <View style={[styles.cornerIndicator, styles.bottomLeft]} />
        <View style={[styles.cornerIndicator, styles.bottomRight]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor removed from here - now dynamic
    borderWidth: 3,
    borderColor: '#007bff',
    borderRadius: 16,
    position: 'relative',
    minWidth: 200,
    minHeight: 200,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 8px 32px rgba(0, 123, 255, 0.15)',
    overflow: 'hidden',
  },
  resizing: {
    borderColor: '#28a745',
    boxShadow: '0 12px 48px rgba(40, 167, 69, 0.25)',
  },
  header: {
    backgroundColor: '#007bff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 16px rgba(0, 123, 255, 0.2)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  headerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sizeText: {
    color: 'white',
    fontSize: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    fontWeight: '600',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  content: {
    flex: 1,
    padding: 24,
    position: 'relative',
    // backgroundColor removed from here - now dynamic
  },
  
  resizeIconText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },

  resizeIndicator: {
    position: 'absolute',
    top: -40,
    left: '50%',
    backgroundColor: '#28a745',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    zIndex: 20,
    borderWidth: 2,
    borderColor: 'white',
    transform: [{ translateX: -50 }],
  },
  resizeIndicatorText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
  },

  // Cool corner indicators
  cornerIndicators: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    zIndex: 1,
  },
  cornerIndicator: {
    position: 'absolute',
    width: 12,
    height: 12,
    backgroundColor: '#007bff',
    opacity: 0.3,
  },
  topLeft: {
    top: 8,
    left: 8,
    borderBottomRightRadius: 6,
  },
  topRight: {
    top: 8,
    right: 8,
    borderBottomLeftRadius: 6,
  },
  bottomLeft: {
    bottom: 8,
    left: 8,
    borderTopRightRadius: 6,
  },
  bottomRight: {
    bottom: 8,
    right: 8,
    borderTopLeftRadius: 6,
  },
});

export default ResizableContainer;