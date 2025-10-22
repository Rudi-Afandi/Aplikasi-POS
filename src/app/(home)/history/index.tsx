import { Surface } from 'heroui-native';
import { useMemo } from 'react';
import { View } from 'react-native';
import { AppText } from '../../../components/app-text';
import { ScreenScrollView } from '../../../components/screen-scroll-view';
import { SectionTitle } from '../../../components/section-title';

type HistoryItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
};

const statusStyles: Record<HistoryItem['status'], string> = {
  completed: 'bg-success/15 text-success',
  pending: 'bg-warning/15 text-warning',
  failed: 'bg-danger/15 text-danger',
};

export default function HistoryScreen() {
  const history = useMemo<HistoryItem[]>(
    () => [
      {
        id: 'ORD-2031',
        title: 'Purchased Motion Recipes',
        description: 'Motion transitions were added to workspace "Chimera".',
        timestamp: 'May 6, 2024 · 09:24',
        status: 'completed',
      },
      {
        id: 'ORD-2027',
        title: 'Renewed Starter UI Kit',
        description: 'Subscription renewed for another 12 months.',
        timestamp: 'Apr 18, 2024 · 15:42',
        status: 'pending',
      },
      {
        id: 'ORD-2019',
        title: 'Team invite failed',
        description: 'Email delivery bounced for teammate @luna.dev.',
        timestamp: 'Apr 02, 2024 · 10:03',
        status: 'failed',
      },
    ],
    []
  );

  return (
    <ScreenScrollView contentContainerClassName="gap-10">
      <View className="gap-6">
        <SectionTitle title="Activity" />
        <AppText className="text-sm text-foreground/70">
          Keep track of catalog purchases and workspace changes. Activities are grouped by the
          most recent updates.
        </AppText>
      </View>

      <View className="gap-5">
        {history.map((item, index) => (
          <View key={item.id} className="flex-row items-stretch gap-4">
            <View className="items-center">
              <View className="w-2 h-2 rounded-full bg-accent" />
              {index !== history.length - 1 && (
                <View className="flex-1 w-px bg-divider" />
              )}
            </View>

            <Surface className="flex-1 gap-2 rounded-2xl border border-divider bg-surface-1 p-4">
              <View className="flex-row items-center justify-between">
                <AppText className="text-sm font-semibold text-foreground">
                  {item.title}
                </AppText>
                <AppText className="text-[10px] uppercase tracking-wider text-foreground/60">
                  {item.id}
                </AppText>
              </View>
              <AppText className="text-sm text-foreground/70">{item.description}</AppText>
              <View className="flex-row items-center justify-between pt-2">
                <AppText className="text-xs text-foreground/50">{item.timestamp}</AppText>
                <AppText className={`rounded-full px-3 py-1 text-[10px] font-medium ${statusStyles[item.status]}`}>
                  {item.status}
                </AppText>
              </View>
            </Surface>
          </View>
        ))}
      </View>
    </ScreenScrollView>
  );
}
