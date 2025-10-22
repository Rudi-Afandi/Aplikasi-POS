import Ionicons from "@expo/vector-icons/Ionicons";
import { usePathname, useRouter } from "expo-router";
import { cn, Surface, useTheme } from "heroui-native";
import { useMemo } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "./app-text";

type NavItem = {
  label: string;
  match: string;
  route: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    match: "/",
    route: "/",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    label: "Catalogs",
    match: "/catalogs",
    route: "/catalogs",
    icon: "albums-outline",
    activeIcon: "albums",
  },
  {
    label: "History",
    match: "/history",
    route: "/history",
    icon: "time-outline",
    activeIcon: "time",
  },
  {
    label: "Setting",
    match: "/setting",
    route: "/setting",
    icon: "settings-outline",
    activeIcon: "settings",
  },
];

const normalizePath = (pathname: string) => {
  if (!pathname) {
    return "/";
  }

  if (pathname.startsWith("/(home)")) {
    const withoutGroup = pathname.replace("/(home)", "");
    return withoutGroup.length === 0 ? "/" : withoutGroup;
  }

  return pathname;
};

export const BottomNav = () => {
  const router = useRouter();
  const pathname = normalizePath(usePathname() ?? "/");
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const itemsToRender = useMemo(() => {
    return NAV_ITEMS.map((item) => {
      const isRoot = item.match === "/";
      const isActive = isRoot
        ? pathname === "/"
        : pathname === item.match || pathname.startsWith(`${item.match}/`);

      return {
        ...item,
        isActive,
      };
    });
  }, [pathname]);

  const shouldShowNav = useMemo(() => {
    return itemsToRender.some((item) => item.isActive);
  }, [itemsToRender]);

  if (!shouldShowNav) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: insets.bottom + 8,
        paddingHorizontal: 16,
        paddingTop: 8,
      }}
    >
      <Surface className="flex-row items-center justify-between rounded-2xl border border-divider bg-panel/95 px-4 py-3">
        {itemsToRender.map((item) => {
          const iconName = item.isActive ? item.activeIcon : item.icon;
          const iconColor = item.isActive
            ? colors.accent
            : colors.mutedForeground;

          return (
            <Pressable
              key={item.label}
              className="flex-1 items-center gap-1"
              onPress={() => {
                if (item.isActive) {
                  return;
                }
                router.replace(item.route);
              }}
            >
              <Ionicons name={iconName} size={22} color={iconColor} />
              <AppText
                className={cn(
                  "text-xs font-medium",
                  item.isActive ? "text-accent" : "text-muted-foreground",
                )}
              >
                {item.label}
              </AppText>
            </Pressable>
          );
        })}
      </Surface>
    </View>
  );
};
