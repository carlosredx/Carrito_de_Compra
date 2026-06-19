import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CartItemRow } from '../components/CartItemRow';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { SummaryBar } from '../components/SummaryBar';
import { getProducts } from '../services/catalogService';
import {
  addProductToCart,
  decreaseProductQuantity,
  getCartItemCount,
  getCartTotal,
  getProductQuantity,
  removeProductFromCart,
} from '../services/cartService';
import { loadCart, saveCart } from '../storage/cartStorage';
import { colors } from '../theme/colors';
import { CartItem, Product, ProductCategory } from '../types/store';

const categories: Array<ProductCategory | 'Todos'> = ['Todos', 'Abarrotes', 'Bebidas', 'Limpieza', 'Panaderia'];

export function StoreScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'Todos'>('Todos');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [canPersistCart, setCanPersistCart] = useState(false);
  const [isCartVisible, setIsCartVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function bootstrapStore() {
      try {
        setIsLoading(true);
        const [loadedProducts, savedCart] = await Promise.all([getProducts(), loadCart()]);

        if (!isMounted) {
          return;
        }

        setProducts(loadedProducts);
        setCart(savedCart);
        setErrorMessage('');
      } catch (error) {
        console.warn('Store bootstrap failed', error);
        setErrorMessage('No se pudo cargar el catalogo. Intente nuevamente.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setCanPersistCart(true);
        }
      }
    }

    bootstrapStore();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!canPersistCart) {
      return;
    }

    saveCart(cart).catch((error) => {
      console.warn('Cart autosave failed', error);
      setErrorMessage('El carrito cambio, pero no se pudo guardar localmente.');
    });
  }, [cart, canPersistCart]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [products, search, selectedCategory]);

  const total = getCartTotal(cart);
  const itemCount = getCartItemCount(cart);

  function handleAddProduct(product: Product) {
    setCart((currentCart) => addProductToCart(currentCart, product));
    console.log(`Product added to cart: ${product.name}`);
  }

  function handleIncreaseQuantity(productId: string) {
    const product = products.find((item) => item.id === productId);

    if (!product) {
      return;
    }

    setCart((currentCart) => addProductToCart(currentCart, product));
  }

  function handleDecreaseQuantity(productId: string) {
    setCart((currentCart) => decreaseProductQuantity(currentCart, productId));
  }

  function handleRemoveProduct(productId: string) {
    setCart((currentCart) => removeProductFromCart(currentCart, productId));
  }

  function handleClearCart() {
    setCart([]);
  }

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.primary} size="large" />
        <Text style={styles.loadingText}>Cargando almacen...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <View style={styles.heroText}>
          <Text style={styles.eyebrow}>Tema 6</Text>
          <Text style={styles.title}>Mi Almacen</Text>
          <Text style={styles.subtitle}>Catalogo con carrito de compras para un almacen de barrio.</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => setIsCartVisible(true)}
          style={({ pressed }) => [styles.cartButton, pressed && styles.pressedButton]}
        >
          <View style={styles.cartIcon}>
            <View style={styles.cartHandle} />
            <View style={styles.cartBasket} />
            <View style={styles.cartWheels}>
              <View style={styles.cartWheel} />
              <View style={styles.cartWheel} />
            </View>
          </View>
          <View style={[styles.cartBadge, itemCount === 0 && styles.cartBadgeEmpty]}>
            <Text style={styles.cartBadgeText}>{itemCount}</Text>
          </View>
        </Pressable>
      </View>

      {errorMessage.length > 0 && <Text style={styles.error}>{errorMessage}</Text>}

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Catalogo</Text>
          <TextInput
            onChangeText={setSearch}
            placeholder="Buscar arroz, bebida, limpieza..."
            placeholderTextColor={colors.muted}
            style={styles.input}
            value={search}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroller}>
            {categories.map((category) => {
              const isSelected = selectedCategory === category;

              return (
                <Pressable
                  accessibilityRole="button"
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}
                >
                  <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>{category}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {filteredProducts.length === 0 ? (
            <EmptyState title="Sin productos" message="No hay coincidencias para la busqueda actual." />
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                onAdd={handleAddProduct}
                product={product}
                quantityInCart={getProductQuantity(cart, product.id)}
              />
            ))
          )}
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        onRequestClose={() => setIsCartVisible(false)}
        transparent
        visible={isCartVisible}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.cartPanel}>
            <View style={styles.cartPanelHeader}>
              <View>
                <Text style={styles.cartPanelTitle}>Carrito</Text>
                <Text style={styles.cartPanelSubtitle}>{itemCount} producto(s) seleccionados</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIsCartVisible(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>Cerrar</Text>
              </Pressable>
            </View>

            <SummaryBar itemCount={itemCount} total={total} onClear={handleClearCart} />

            <ScrollView contentContainerStyle={styles.cartPanelContent}>
              {cart.length === 0 ? (
                <EmptyState title="Carrito vacio" message="Agregue productos desde el catalogo para calcular el total." />
              ) : (
                cart.map((item) => (
                  <CartItemRow
                    item={item}
                    key={item.product.id}
                    onDecrease={handleDecreaseQuantity}
                    onIncrease={handleIncreaseQuantity}
                    onRemove={handleRemoveProduct}
                  />
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  centered: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 12,
  },
  container: {
    padding: 18,
    paddingBottom: 36,
  },
  topBar: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'space-between',
    padding: 18,
    paddingBottom: 16,
  },
  heroText: {
    flex: 1,
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.primaryDark,
    fontSize: 30,
    fontWeight: '900',
    marginTop: 4,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 6,
  },
  cartButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 18,
    height: 64,
    justifyContent: 'center',
    position: 'relative',
    width: 64,
  },
  pressedButton: {
    opacity: 0.82,
  },
  cartIcon: {
    height: 32,
    position: 'relative',
    width: 34,
  },
  cartHandle: {
    borderColor: colors.surface,
    borderTopWidth: 3,
    height: 8,
    left: 2,
    position: 'absolute',
    top: 2,
    transform: [{ rotate: '-20deg' }],
    width: 12,
  },
  cartBasket: {
    borderColor: colors.surface,
    borderRadius: 4,
    borderWidth: 3,
    height: 17,
    left: 7,
    position: 'absolute',
    top: 8,
    width: 25,
  },
  cartWheels: {
    flexDirection: 'row',
    gap: 10,
    left: 12,
    position: 'absolute',
    top: 27,
  },
  cartWheel: {
    backgroundColor: colors.surface,
    borderRadius: 3,
    height: 6,
    width: 6,
  },
  cartBadge: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderColor: colors.surface,
    borderRadius: 12,
    borderWidth: 2,
    height: 24,
    justifyContent: 'center',
    position: 'absolute',
    right: -4,
    top: -4,
    minWidth: 24,
    paddingHorizontal: 5,
  },
  cartBadgeEmpty: {
    backgroundColor: colors.muted,
  },
  cartBadgeText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '900',
  },
  error: {
    backgroundColor: '#fff5f5',
    borderColor: '#fed7d7',
    borderRadius: 8,
    borderWidth: 1,
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 14,
    marginHorizontal: 18,
    marginTop: 14,
    padding: 12,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 12,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 15,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  categoryScroller: {
    marginBottom: 14,
  },
  categoryChip: {
    backgroundColor: colors.chip,
    borderRadius: 18,
    marginRight: 8,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  categoryChipSelected: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  categoryTextSelected: {
    color: colors.surface,
  },
  modalBackdrop: {
    backgroundColor: 'rgba(8, 40, 63, 0.42)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  cartPanel: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    maxHeight: '82%',
    padding: 18,
  },
  cartPanelHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  cartPanelTitle: {
    color: colors.primaryDark,
    fontSize: 24,
    fontWeight: '900',
  },
  cartPanelSubtitle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  closeButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  cartPanelContent: {
    paddingBottom: 24,
  },
});
