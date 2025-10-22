import { Button, Chip, cn, useTheme } from "heroui-native";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  type StyleProp,
  useWindowDimensions,
  View,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "../../../components/app-text";
import { SectionTitle } from "../../../components/section-title";

type Product = {
  id: string;
  title: string;
  price: string;
  category: string;
  image: string;
};

const CATEGORY_OPTIONS = [
  { id: "all", label: "Semua" },
  { id: "beverages", label: "Minuman" },
  { id: "meals", label: "Makanan" },
  { id: "snacks", label: "Camilan" },
  { id: "dessert", label: "Dessert" },
];

const PRODUCTS: Product[] = [
  {
    id: "prd-espresso",
    title: "Espresso Shot",
    price: "Rp18.000",
    category: "beverages",
    image:
      "https://images.unsplash.com/photo-1503481766315-7a586b20f66d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-flat-white",
    title: "Flat White",
    price: "Rp32.000",
    category: "beverages",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-iced-matcha",
    title: "Iced Matcha",
    price: "Rp35.000",
    category: "beverages",
    image:
      "https://images.unsplash.com/photo-1548855510-9051947c2617?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-avocado-toast",
    title: "Avocado Toast",
    price: "Rp42.000",
    category: "meals",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-pasta",
    title: "Creamy Pasta",
    price: "Rp56.000",
    category: "meals",
    image:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-salad",
    title: "Garden Salad",
    price: "Rp30.000",
    category: "meals",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-brownies",
    title: "Fudge Brownies",
    price: "Rp27.000",
    category: "dessert",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-cheesecake",
    title: "Berry Cheesecake",
    price: "Rp38.000",
    category: "dessert",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-croissant",
    title: "Butter Croissant",
    price: "Rp22.000",
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-chips",
    title: "Truffle Fries",
    price: "Rp28.000",
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1550450003-1d9110c1a261?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-smoothie",
    title: "Berry Smoothie",
    price: "Rp33.000",
    category: "beverages",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "prd-waffle",
    title: "Maple Waffle",
    price: "Rp31.000",
    category: "dessert",
    image:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80",
  },
];

type ProductCardProps = {
  product: Product;
  style: StyleProp<ViewStyle>;
  imageHeight: number;
  quantity: number;
  onPress: () => void;
  accentColor: string;
};

const ProductCard = ({
  product,
  style,
  imageHeight,
  quantity,
  onPress,
  accentColor,
}: ProductCardProps) => {
  const isSelected = quantity > 0;

  return (
    <Pressable style={[style, { overflow: "hidden" }]} onPress={onPress}>
      <View
        className={cn(
          "gap-0 rounded-xl border-2",
          isSelected
            ? "bg-accent/10 border-accent/40"
            : "bg-surface-1 border-divider",
        )}
      >
        <View className="relative">
          <Image
            source={{ uri: product.image }}
            style={{
              width: "100%",
              height: imageHeight,
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
            }}
            resizeMode="cover"
          />
          {isSelected && (
            <View className="absolute top-2 right-2">
              <Chip className="bg-accent">
                <Chip.Label className="text-white font-bold text-sm">
                  {quantity}
                </Chip.Label>
              </Chip>
            </View>
          )}
        </View>
        <View className="gap-3 px-3 py-4">
          <AppText className="text-base font-semibold text-foreground">
            {product.title}
          </AppText>
          <AppText className="text-sm text-foreground/60">
            {product.price}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
};

export default function CatalogsScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProducts, setSelectedProducts] = useState<
    Record<string, number>
  >({});
  const { width, height } = useWindowDimensions();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const isPortrait = height >= width;
  const horizontalPadding = 20; // px-5 from ScreenScrollView
  const cardGap = 16;
  const minCardWidth = 120;
  const maxCardWidth = 220;
  const cardImageHeight = 150;

  const maxColumnsByWidth = useMemo(() => {
    const available = width - horizontalPadding * 2;
    const estimated = Math.max(
      1,
      Math.floor((available + cardGap) / (minCardWidth + cardGap)),
    );

    return Math.max(1, estimated);
  }, [width, horizontalPadding, cardGap, minCardWidth]);

  const columns = useMemo(() => {
    if (isPortrait) {
      return Math.max(2, Math.min(maxColumnsByWidth, 3));
    }
    return Math.max(2, maxColumnsByWidth);
  }, [isPortrait, maxColumnsByWidth]);

  const availableWidth =
    width - horizontalPadding * 2 - cardGap * (columns - 1);
  const rawCardWidth = availableWidth / columns;
  const cardWidth = Math.max(
    110,
    Math.min(
      maxCardWidth,
      Number.isFinite(rawCardWidth) ? rawCardWidth : minCardWidth,
    ),
  );

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return PRODUCTS;
    }
    return PRODUCTS.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  const selectedProductsCount = useMemo(() => {
    return Object.values(selectedProducts).reduce(
      (sum, quantity) => sum + quantity,
      0,
    );
  }, [selectedProducts]);

  const selectedProductsTotal = useMemo(() => {
    return Object.entries(selectedProducts).reduce(
      (total, [productId, quantity]) => {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (product) {
          // Extract numeric value from price string (e.g., "Rp18.000" → 18000)
          const priceNumber = parseInt(product.price.replace(/[^\d]/g, ""), 10);
          return total + priceNumber * quantity;
        }
        return total;
      },
      0,
    );
  }, [selectedProducts]);

  const hasSelectedProducts = selectedProductsCount > 0;

  const handleProductSelect = (productId: string) => {
    setSelectedProducts((prev) => {
      const currentQuantity = prev[productId] ?? 0;
      return {
        ...prev,
        [productId]: currentQuantity + 1,
      };
    });
  };

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingTop: 16,
          paddingBottom: insets.bottom + 96,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-10">
          <View className="gap-6">
            <AppText className="text-sm text-foreground/70">
              Cari produk dengan cepat berdasarkan kategori dan tambahkan ke
              keranjang POS hanya dengan satu tap.
            </AppText>
          </View>

          <View className="gap-6">
            <View className="gap-3">
              <AppText className="text-xs font-semibold uppercase tracking-wide text-foreground/60">
                Kategori
              </AppText>
              <View className="flex-row flex-wrap gap-2">
                {CATEGORY_OPTIONS.map((option) => {
                  const isActive = selectedCategory === option.id;

                  return (
                    <Chip
                      key={option.id}
                      size="sm"
                      onPress={() => setSelectedCategory(option.id)}
                      className={cn(
                        "border border-divider/60 bg-surface-2",
                        isActive && "border-accent/40 bg-accent/15",
                      )}
                    >
                      <Chip.Label
                        className={cn(
                          "text-xs font-medium text-foreground/70",
                          isActive && "text-accent",
                        )}
                      >
                        {option.label}
                      </Chip.Label>
                    </Chip>
                  );
                })}
              </View>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              marginHorizontal: -(cardGap / 2),
            }}
          >
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                style={{
                  width: cardWidth,
                  marginHorizontal: cardGap / 2,
                  marginBottom: cardGap,
                }}
                imageHeight={cardImageHeight}
                quantity={selectedProducts[product.id] ?? 0}
                onPress={() => handleProductSelect(product.id)}
                accentColor={colors.accent}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {hasSelectedProducts && (
        <View className="absolute left-4 right-4" style={{ bottom: 90 }}>
          <View className="bg-surface-1 rounded-2xl border border-divider/60 shadow-lg p-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <AppText className="text-xs text-foreground/60 font-medium">
                  Total Orders ({selectedProductsCount} items)
                </AppText>
                <AppText className="text-lg font-bold text-foreground">
                  Rp {selectedProductsTotal.toLocaleString("id-ID")}
                </AppText>
              </View>
              <Button
                size="sm"
                className="rounded-full bg-accent"
                onPress={() =>
                  router.push({
                    pathname: "/(home)/order-details",
                    params: {
                      selectedProducts: JSON.stringify(selectedProducts),
                    },
                  })
                }
              >
                <Button.Label className="text-white font-semibold px-4">
                  Order Details
                </Button.Label>
              </Button>
            </View>
          </View>
        </View>
      )}
    </>
  );
}
