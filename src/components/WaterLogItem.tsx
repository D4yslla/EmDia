import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  PanResponder,
  StyleSheet,
} from 'react-native';
import { Droplet, Trash2 } from 'lucide-react-native';
import { theme } from '../theme/theme';
import { WaterLog } from '../context/EmDiaContext';

interface WaterLogItemProps {
  item: WaterLog;
  onRemove: (id: string) => void;
}

const ACTION_WIDTH = 84;

export function WaterLogItem({ item, onRemove }: WaterLogItemProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const isOpenRef = useRef(false);

  function snapTo(toValue: number) {
    isOpenRef.current = toValue !== 0;
    Animated.spring(translateX, {
      toValue,
      useNativeDriver: true,
      bounciness: 4,
    }).start();
  }

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 8 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, gesture) => {
        const base = isOpenRef.current ? -ACTION_WIDTH : 0;
        const nextX = Math.max(-ACTION_WIDTH, Math.min(0, base + gesture.dx));
        translateX.setValue(nextX);
      },
      onPanResponderRelease: (_, gesture) => {
        const base = isOpenRef.current ? -ACTION_WIDTH : 0;
        const finalX = base + gesture.dx;

        if (gesture.vx > 0.3) {
          snapTo(0);
        } else if (gesture.vx < -0.3 || finalX < -ACTION_WIDTH / 2) {
          snapTo(-ACTION_WIDTH);
        } else {
          snapTo(0);
        }
      },
      onPanResponderTerminate: () => {
        snapTo(isOpenRef.current ? -ACTION_WIDTH : 0);
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.deleteAction}
        onPress={() => onRemove(item.id)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`Apagar registro de ${item.amount} ml`}
      >
        <Trash2 size={20} color={theme.colors.white} />
      </TouchableOpacity>

      <Animated.View
        style={[styles.row, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.left}>
          <View style={styles.iconCircle}>
            <Droplet size={18} color={theme.colors.bluePrimary} />
          </View>
          <Text style={styles.amount}>{item.amount} ml</Text>
        </View>

        <Text style={styles.time}>{item.time}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: theme.radius.md,
  },
  deleteAction: {
    position: 'absolute',
    right: 0,
    top: 4,
    bottom: 4,
    width: 70,
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    backgroundColor: theme.colors.background,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  time: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});
