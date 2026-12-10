import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { TouchableOpacityProps } from 'react-native';

type Props = TouchableOpacityProps & {
  title: string;
  color?: string;
};

export function PrimaryButton({ title, color = '#1F7F76', ...rest }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={title.replace('+', '').replace('✓', '').trim()}
      {...rest}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});