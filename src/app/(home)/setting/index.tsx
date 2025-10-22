import { Button, Divider, Surface, Switch } from 'heroui-native';
import { useState } from 'react';
import { View } from 'react-native';
import { AppText } from '../../../components/app-text';
import { ScreenScrollView } from '../../../components/screen-scroll-view';
import { SectionTitle } from '../../../components/section-title';

export default function SettingScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  return (
    <ScreenScrollView contentContainerClassName="gap-10">
      <View className="gap-6">
        <SectionTitle title="Preferences" />
        <AppText className="text-sm text-foreground/70">
          Configure how HeroUI Native behaves across your workspace. These settings apply to the
          current device and can be refined per project later.
        </AppText>
      </View>

      <Surface className="gap-4 rounded-2xl border border-divider bg-surface-1 p-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <AppText className="text-base font-medium text-foreground">
              Push notifications
            </AppText>
            <AppText className="text-sm text-foreground/60">
              Receive status updates about catalog changes and workspace invites.
            </AppText>
          </View>
          <Switch
            isSelected={notificationsEnabled}
            onSelectedChange={setNotificationsEnabled}
          />
        </View>

        <Divider className="bg-divider/70" />

        <View className="flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <AppText className="text-base font-medium text-foreground">
              Analytics sharing
            </AppText>
            <AppText className="text-sm text-foreground/60">
              Help us improve HeroUI by sharing anonymous usage patterns.
            </AppText>
          </View>
          <Switch
            isSelected={analyticsEnabled}
            onSelectedChange={setAnalyticsEnabled}
          />
        </View>
      </Surface>

      <Surface className="gap-3 rounded-2xl border border-divider bg-surface-1 p-4">
        <AppText className="text-base font-semibold text-foreground">
          Danger zone
        </AppText>
        <AppText className="text-sm text-foreground/60">
          Reset cached catalogs and remove locally stored credentials from this device.
        </AppText>
        <Button variant="danger">Reset workspace state</Button>
      </Surface>
    </ScreenScrollView>
  );
}
