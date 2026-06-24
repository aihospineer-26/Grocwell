import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { navigate, NoParamScreen } from '../navigation/navigationRef';
import { useSidePanel } from '../state/SidePanelContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

const menuItems: { id: string; label: string; emoji: string; screen: NoParamScreen }[] = [
  { id: 'profile', label: 'Profile', emoji: '🙍', screen: 'Profile' },
  { id: 'settings', label: 'Settings', emoji: '⚙️', screen: 'Settings' },
  { id: 'support', label: 'Customer Support', emoji: '🎧', screen: 'CustomerSupport' },
  { id: 'faqs', label: 'FAQs', emoji: '❓', screen: 'Faq' },
];

export function SidePanel() {
  const { isOpen, close } = useSidePanel();
  const { width } = useWindowDimensions();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const panelWidth = Math.min(300, width * 0.78);
  const translateX = useRef(new Animated.Value(panelWidth)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: isOpen ? 0 : panelWidth,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [isOpen, panelWidth, translateX]);

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={close}>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={close} />
        <Animated.View
          style={[styles.panel, { width: panelWidth, transform: [{ translateX }] }]}
        >
          <Text style={[typography.heading, styles.title]}>Menu</Text>
          {menuItems.map((item) => (
            <Pressable
              key={item.id}
              style={styles.item}
              onPress={() => {
                close();
                navigate(item.screen);
              }}
            >
              <Text style={styles.emoji}>{item.emoji}</Text>
              <Text style={typography.subheading}>{item.label}</Text>
            </Pressable>
          ))}
        </Animated.View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    root: {
      flex: 1,
    },
    backdrop: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    panel: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      backgroundColor: colors.surface,
      paddingTop: spacing.xxl,
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
    },
    title: {
      marginBottom: spacing.md,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      borderRadius: radius.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    emoji: {
      fontSize: 20,
    },
  });
}
