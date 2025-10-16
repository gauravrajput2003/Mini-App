import React from 'react';
import { Image as RNImage, StyleSheet } from 'react-native';

const Image = ({ source, style, onDrag }) => {
  return (
    <RNImage
      source={source}
      style={[styles.image, style]}
      onMoveShouldSetResponder={onDrag}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
});

export default Image;