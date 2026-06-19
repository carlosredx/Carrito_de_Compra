import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { Product } from '../types/store';
import { formatCLP } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, quantityInCart, onAdd }: ProductCardProps) {
  const isOutOfStock = quantityInCart >= product.stock;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.category}>{product.category}</Text>
        </View>
        <Text style={styles.price}>{formatCLP(product.price)}</Text>
      </View>

      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.footer}>
        <Text style={styles.stock}>
          Stock: {product.stock} | En carrito: {quantityInCart}
        </Text>
        <Pressable
          accessibilityRole="button"
          disabled={isOutOfStock}
          onPress={() => onAdd(product)}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.pressed,
            isOutOfStock && styles.disabledButton,
          ]}
        >
          <Text style={styles.addButtonText}>{isOutOfStock ? 'Sin stock' : 'Agregar'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 14,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  price: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '800',
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 10,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  stock: {
    color: colors.muted,
    fontSize: 12,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  addButtonText: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: colors.muted,
  },
  pressed: {
    opacity: 0.82,
  },
});
