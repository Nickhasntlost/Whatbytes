import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { appColors, appRadius, appSpacing } from '../theme';
import { ScalePressable } from './ScalePressable';

export type NavTab = 'home' | 'calendar' | 'tasks' | 'profile';

interface BottomNavBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onAddPress: () => void;
}

export function BottomNavBar({
  activeTab,
  onSelectTab,
  onAddPress,
}: BottomNavBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, appSpacing.gutterXl) },
      ]}
    >
      <View style={styles.pill}>
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Home"
          pressedScale={0.88}
          onPress={() => onSelectTab('home')}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons
            name={activeTab === 'home' ? 'home' : 'home-outline'}
            size={22}
            color={activeTab === 'home' ? appColors.text : appColors.muted}
          />
        </ScalePressable>

        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Calendar"
          pressedScale={0.88}
          onPress={() => onSelectTab('calendar')}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons
            name={activeTab === 'calendar' ? 'calendar-blank' : 'calendar-blank-outline'}
            size={21}
            color={activeTab === 'calendar' ? appColors.text : appColors.muted}
          />
        </ScalePressable>

        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Tasks"
          pressedScale={0.88}
          onPress={() => onSelectTab('tasks')}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons
            name="format-list-bulleted"
            size={22}
            color={activeTab === 'tasks' ? appColors.text : appColors.muted}
          />
        </ScalePressable>

        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Profile"
          pressedScale={0.88}
          onPress={() => onSelectTab('profile')}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons
            name={activeTab === 'profile' ? 'account' : 'account-outline'}
            size={22}
            color={activeTab === 'profile' ? appColors.text : appColors.muted}
          />
        </ScalePressable>
      </View>

      <ScalePressable
        accessibilityRole="button"
        accessibilityLabel="Add new task"
        pressedScale={0.92}
        onPress={onAddPress}
        style={styles.fab}
      >
        <MaterialCommunityIcons name="plus" size={22} color={appColors.onPrimary} />
      </ScalePressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: appSpacing.gutterMd,
    paddingHorizontal: appSpacing.gutterXl,
    paddingTop: appSpacing.gutterMd,
    backgroundColor: appColors.background,
  },
  pill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.full,
    paddingHorizontal: appSpacing.gutterXl,
    paddingVertical: appSpacing.gutterSm,
  },
  iconButton: {
    padding: 4,
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: appColors.primaryButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
