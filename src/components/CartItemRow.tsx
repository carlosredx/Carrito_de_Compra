import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { CartItem } from '../types/store';
import { formatCLP } from '../utils/currency';

interface CartItemRowProps {
  item: CartItem;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
}

export function CartItemRow({ item, onIncrease, onDecrease, onRemove }: CartItemRowProps) {
  const subtotal = item.product.price * item.quantity;
  const canIncrease = item.quantity < item.product.stock;

  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.product.name}</Text>
        <Text style={styles.subtotal}>{formatCLP(subtotal)}</Text>
      </View>

      <View style={styles.controls}>
        <Pressable accessibilityRole="button" onPress={() => onDecrease(item.product.id)} style={styles.roundButton}>
          <Text style={styles.roundButtonText}>-</Text>
        </Pressable>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <Pressable
          accessibilityRole="button"
          disabled={!canIncrease}
          onPress={() => onIncrease(item.product.id)}
          style={[styles.roundButton, !canIncrease && styles.disabledButton]}
        >
          <Text style={styles.roundButtonText}>+</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => onRemove(item.product.id)} style={styles.removeButton}>
          <Text style={styles.removeText}>Quitar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingVertical: 12,
  },
  info: {
    marginBottom: 10,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  subtotal: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  controls: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  roundButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  roundButtonText: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: '800',
  },
  quantity: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    minWidth: 24,
    textAlign: 'center',
  },
  removeButton: {
    borderColor: colors.danger,
    borderRadius: 6,
    borderWidth: 1,
    marginLeft: 'auto',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  removeText: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: colors.muted,
  },
});
