import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Accordion,
  Button,
  Card,
  Chip,
  cn,
  Dialog,
  TextField,
  useTheme,
} from "heroui-native";
import { AppText } from "../../../components/app-text";
import { SectionTitle } from "../../../components/section-title";

// Import from catalogs screen - ideally this should be moved to a shared types file
const PRODUCTS = [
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

type SelectedProduct = {
  id: string;
  title: string;
  price: string;
  quantity: number;
  totalPrice: number;
};

type Charges = {
  discount: string;
  service: string;
  tax: string;
};

export default function OrderDetailsScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  // Parse selected products from params
  const initialSelectedProducts = params.selectedProducts
    ? JSON.parse(params.selectedProducts as string)
    : {};

  const [selectedProducts, setSelectedProducts] = useState<
    Record<string, number>
  >(initialSelectedProducts);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<SelectedProduct | null>(
    null,
  );
  const [charges, setCharges] = useState<Charges>({
    discount: "0",
    service: "0",
    tax: "0",
  });
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "discount",
    "service",
    "tax",
  ]);

  // Calculate products data
  const productsList = Object.entries(selectedProducts)
    .map(([id, quantity]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return null;

      const priceNumber = parseInt(product.price.replace(/[^\d]/g, ""), 10);
      const totalPrice = priceNumber * quantity;

      return {
        id,
        title: product.title,
        price: product.price,
        quantity,
        totalPrice,
      };
    })
    .filter(Boolean) as SelectedProduct[];

  // Calculate totals
  const subtotal = productsList.reduce((sum, item) => sum + item.totalPrice, 0);
  const discountAmount =
    parseInt(charges.discount.replace(/[^\d]/g, ""), 10) || 0;
  const serviceAmount =
    parseInt(charges.service.replace(/[^\d]/g, ""), 10) || 0;
  const taxAmount = parseInt(charges.tax.replace(/[^\d]/g, ""), 10) || 0;
  const grandTotal = subtotal - discountAmount + serviceAmount + taxAmount;

  const handleProductEdit = (product: SelectedProduct) => {
    console.log('Product clicked:', product.title);
    setEditingProduct(product);
    setShowEditModal(true);
  };

  const handleQuantityUpdate = (newQuantity: number) => {
    if (!editingProduct) return;

    if (newQuantity <= 0) {
      // Remove product entirely
      const newSelectedProducts = { ...selectedProducts };
      delete newSelectedProducts[editingProduct.id];
      setSelectedProducts(newSelectedProducts);
    } else {
      // Update quantity
      setSelectedProducts((prev) => ({
        ...prev,
        [editingProduct.id]: newQuantity,
      }));
    }

    setShowEditModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = () => {
    if (!editingProduct) return;

    Alert.alert(
      "Hapus Produk",
      `Apakah Anda yakin ingin menghapus ${editingProduct.title} dari pesanan?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => {
            const newSelectedProducts = { ...selectedProducts };
            delete newSelectedProducts[editingProduct.id];
            setSelectedProducts(newSelectedProducts);
            setShowEditModal(false);
            setEditingProduct(null);
          },
        },
      ],
    );
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section],
    );
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top,
      }}
    >
      <View className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Products List */}
          <View className="p-4 gap-4">
            <AppText className="text-lg font-semibold text-foreground mb-4">
              Produk Pesanan
            </AppText>

            {productsList.map((product) => (
              <Card
                key={product.id}
                className={cn(
                  "border border-divider rounded-xl p-4",
                  "active:scale-95",
                )}
                onPress={() => {
                  console.log('Card pressed:', product.title);
                  handleProductEdit(product);
                }}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <AppText className="text-base font-semibold text-foreground">
                      {product.title}
                    </AppText>
                    <AppText className="text-sm text-foreground/60">
                      {product.price} × {product.quantity}
                    </AppText>
                    <AppText className="text-base font-semibold text-accent mt-1">
                      Rp {product.totalPrice.toLocaleString("id-ID")}
                    </AppText>
                  </View>

                  <View className="flex-row items-center gap-2">
                    <Chip size="sm" variant="flat">
                      <Chip.Label className="text-xs">
                        {product.quantity}x
                      </Chip.Label>
                    </Chip>
                    <AppText className="text-xs text-foreground/40">
                        Tap untuk edit
                      </AppText>
                    </View>
                </View>
              </Card>
            ))}
          </View>

          {/* Collapsible Charges Section */}
          <View className="p-4 gap-4">
            <AppText className="text-lg font-semibold text-foreground mb-4">
              Biaya Tambahan
            </AppText>

            <Accordion variant="border" className="gap-3">
              <Accordion.Item key="discount" value="discount">
                <Accordion.Trigger>
                  <View className="flex-row items-center justify-between flex-1">
                    <AppText className="font-medium text-foreground">
                      Diskon
                    </AppText>
                    <AppText className="text-accent font-semibold">
                      Rp {discountAmount.toLocaleString("id-ID")}
                    </AppText>
                  </View>
                  <Accordion.Indicator />
                </Accordion.Trigger>
                <Accordion.Content>
                  <View className="px-4 pb-4">
                    <TextField
                      label="Nominal Diskon"
                      placeholder="Masukkan nominal diskon"
                      value={charges.discount}
                      onChangeText={(text) =>
                        setCharges((prev) => ({ ...prev, discount: text }))
                      }
                      keyboardType="numeric"
                    />
                  </View>
                </Accordion.Content>
              </Accordion.Item>

              <Accordion.Item key="service" value="service">
                <Accordion.Trigger>
                  <View className="flex-row items-center justify-between flex-1">
                    <AppText className="font-medium text-foreground">
                      Service Charge
                    </AppText>
                    <AppText className="text-accent font-semibold">
                      Rp {serviceAmount.toLocaleString("id-ID")}
                    </AppText>
                  </View>
                  <Accordion.Indicator />
                </Accordion.Trigger>
                <Accordion.Content>
                  <View className="px-4 pb-4">
                    <TextField
                      label="Biaya Service"
                      placeholder="Masukkan biaya service"
                      value={charges.service}
                      onChangeText={(text) =>
                        setCharges((prev) => ({ ...prev, service: text }))
                      }
                      keyboardType="numeric"
                    />
                  </View>
                </Accordion.Content>
              </Accordion.Item>

              <Accordion.Item key="tax" value="tax">
                <Accordion.Trigger>
                  <View className="flex-row items-center justify-between flex-1">
                    <AppText className="font-medium text-foreground">
                      Pajak (Tax)
                    </AppText>
                    <AppText className="text-accent font-semibold">
                      Rp {taxAmount.toLocaleString("id-ID")}
                    </AppText>
                  </View>
                  <Accordion.Indicator />
                </Accordion.Trigger>
                <Accordion.Content>
                  <View className="px-4 pb-4">
                    <TextField
                      label="Nominal Pajak"
                      placeholder="Masukkan nominal pajak"
                      value={charges.tax}
                      onChangeText={(text) =>
                        setCharges((prev) => ({ ...prev, tax: text }))
                      }
                      keyboardType="numeric"
                    />
                  </View>
                </Accordion.Content>
              </Accordion.Item>
            </Accordion>
          </View>

          {/* Summary Section */}
          <View className="p-4 gap-3">
            <AppText className="text-lg font-semibold text-foreground mb-4">
              Ringkasan Pembayaran
            </AppText>

            <Card className="border border-divider rounded-xl p-4 gap-3">
              <View className="flex-row justify-between">
                <AppText className="text-foreground">Subtotal</AppText>
                <AppText className="font-semibold">
                  Rp {subtotal.toLocaleString("id-ID")}
                </AppText>
              </View>

              <View className="flex-row justify-between">
                <AppText className="text-foreground">Diskon</AppText>
                <AppText className="font-semibold text-red-500">
                  -Rp {discountAmount.toLocaleString("id-ID")}
                </AppText>
              </View>

              <View className="flex-row justify-between">
                <AppText className="text-foreground">Service Charge</AppText>
                <AppText className="font-semibold">
                  Rp {serviceAmount.toLocaleString("id-ID")}
                </AppText>
              </View>

              <View className="flex-row justify-between">
                <AppText className="text-foreground">Tax</AppText>
                <AppText className="font-semibold">
                  Rp {taxAmount.toLocaleString("id-ID")}
                </AppText>
              </View>

              <View className="h-px bg-divider my-2" />

              <View className="flex-row justify-between">
                <AppText className="text-lg font-bold text-foreground">
                  Total
                </AppText>
                <AppText className="text-lg font-bold text-accent">
                  Rp {grandTotal.toLocaleString("id-ID")}
                </AppText>
              </View>
            </Card>
          </View>

          {/* Pay Order Button */}
          <View className="p-4 pb-8">
            <Button
              className="rounded-full bg-accent"
              onPress={() => router.push("/payment")}
            >
              <Button.Label className="text-white font-semibold text-lg">
                Pay Order
              </Button.Label>
            </Button>
          </View>
        </ScrollView>
      </View>

      {/* Edit Quantity Modal */}
      <Dialog isOpen={showEditModal} onOpenChange={setShowEditModal}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className="bg-surface-1 rounded-xl p-6">
            <Dialog.Close className="self-end -mb-2 z-50" />
            <View className="mb-6 gap-1.5">
              <Dialog.Title className="text-xl font-semibold text-foreground">
                Edit {editingProduct?.title}
              </Dialog.Title>
              <Dialog.Description className="text-sm text-foreground/70">
                Atur jumlah pesanan untuk produk ini
              </Dialog.Description>
            </View>

            <View className="flex-row items-center justify-center gap-8 mb-8">
              <Button
                size="lg"
                variant="flat"
                className="rounded-full w-16 h-16"
                onPress={() =>
                  handleQuantityUpdate((editingProduct?.quantity || 0) - 1)
                }
                disabled={!editingProduct || editingProduct.quantity <= 1}
              >
                <Button.Label className="text-3xl">−</Button.Label>
              </Button>

              <View className="min-w-[120px] items-center">
                <AppText className="text-4xl font-bold text-center text-foreground">
                  {editingProduct?.quantity || 0}
                </AppText>
                <AppText className="text-sm text-center text-foreground/60 mt-1">
                  Pcs
                </AppText>
              </View>

              <Button
                size="lg"
                variant="flat"
                className="rounded-full w-16 h-16"
                onPress={() =>
                  handleQuantityUpdate((editingProduct?.quantity || 0) + 1)
                }
              >
                <Button.Label className="text-3xl">+</Button.Label>
              </Button>
            </View>

            <View className="flex-row gap-3">
              <Dialog.Close asChild>
                <Button variant="ghost" className="flex-1">
                  <Button.Label>Tutup</Button.Label>
                </Button>
              </Dialog.Close>
              <Button
                variant="danger"
                className="flex-1"
                onPress={handleDeleteProduct}
              >
                <Button.Label>Hapus Produk</Button.Label>
              </Button>
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>

      {/* Debug Button */}
      <View className="absolute top-20 left-4">
        <Button
          size="sm"
          variant="flat"
          onPress={() => console.log('Selected products:', selectedProducts)}
        >
          <Button.Label>Debug Selected</Button.Label>
        </Button>
      </View>
    </View>
  );
}
