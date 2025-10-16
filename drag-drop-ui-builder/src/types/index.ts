export interface DroppedComponent {
  id: string;
  type: 'button' | 'text' | 'input' | 'image' | 'container' | 'card' | 'toggle' | 'slider' | 'icon' | 'select' | 'datepicker' | 'resizable-container';
  x: number;
  y: number;
  props?: any;
  style?: ComponentStyle;
  children?: DroppedComponent[];
  width?: number;
  height?: number;
}

export interface ComponentStyle {
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number;
  margin?: number;
  width?: number;
  height?: number;
  opacity?: number;
  shadow?: boolean;
}

export interface ToolboxItem {
  type: 'button' | 'text' | 'input' | 'image' | 'container' | 'card' | 'toggle' | 'slider' | 'icon' | 'select' | 'datepicker' | 'resizable-container';
  label: string;
  icon: string;
  category: 'basic' | 'layout' | 'input' | 'media';
}

// Keep your existing ComponentType if you need it
export interface ComponentType {
  id: string;
  type: 'button' | 'text' | 'image';
  x: number;
  y: number;
}