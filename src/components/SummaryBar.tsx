import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { formatCLP } from '../utils/currency';

interface SummaryBarProps {
  itemCount: number;
  total: number;
  onClear: () => void;
}

export function SummaryBar({ itemCount, total, onClear }: SummaryBarProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>Total carrito</Text>
        <Text style={styles.total}>{formatCLP(total)}</Text>
        <Text style={styles.items}>{itemCount} producto(s) seleccionados</Text>
      </View>

      <Pressable accessibilityRole="button" disabled={itemCount === 0} onPress={onClear} style={styles.clearButton}>
        <Text style={styles.clearText}>Vaciar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.primaryDark,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    padding: 16,
  },
  label: {
    color: colors.chip,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  total: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 2,
  },
  items: {
    color: colors.chip,
    fontSize: 12,
    marginTop: 3,
  },
  clearButton: {
    borderColor: colors.surface,
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  clearText: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '800',
  },
});
