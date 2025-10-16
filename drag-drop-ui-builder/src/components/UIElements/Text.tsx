import React from 'react';
import { Text as RNText, StyleSheet } from 'react-native';

const Text = ({ content, style }) => {
    return <RNText style={[styles.text, style]}>{content}</RNText>;
};

const styles = StyleSheet.create({
    text: {
        fontSize: 16,
        color: '#000',
    },
});

export default Text;