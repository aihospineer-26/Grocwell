import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type CategoryItemProps = {
  image: string;
  name: string;
  onPress?: () => void;
};

export function CategoryItem({ image, name, onPress }: CategoryItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.circle}>
        <Image source={{ uri: image }} style={styles.image} />
      </View>
      <Text style={[typography.caption, styles.label]} numberOfLines={1}>
        {name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 72,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    textAlign: 'center',
  },
});
