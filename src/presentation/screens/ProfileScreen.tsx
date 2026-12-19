import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import { AppHeader } from '../components/AppHeader';
import { BottomNavBar, NavTab } from '../components/BottomNavBar';
import { SparkleSunDoodle } from '../components/Doodles';
import { FadeInView } from '../components/FadeInView';
import { ScalePressable } from '../components/ScalePressable';
import { UserAvatar } from '../components/UserAvatar';
import { appColors, appRadius, appSpacing, appTypography } from '../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'Profile'>;

function formatDisplayName(email: string | null | undefined): string {
  if (!email) return 'Workspace User';
  const local = email.split('@')[0] ?? 'Workspace User';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function ProfileScreen({ navigation }: Props) {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const tasks = useTaskStore((state) => state.tasks);
  const setFilters = useTaskStore((state) => state.setFilters);

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const highActiveCount = tasks.filter(
    (task) => !task.completed && task.priority === 'high',
  ).length;

  const handleSelectTab = (tab: NavTab) => {
    if (tab === 'profile') return;
    if (tab === 'home') {
      setFilters({ priority: 'all', status: 'all' });
    } else if (tab === 'calendar') {
      setFilters({ status: 'incomplete' });
    } else if (tab === 'tasks') {
      setFilters({ status: 'all' });
    }
    navigation.navigate('TaskList', { tab });
  };

  const preferences = [
    {
      icon: 'format-list-checks' as const,
      title: 'All tasks',
      subtitle: `${tasks.length} total tasks`,
      onPress: () => {
        setFilters({ priority: 'all', status: 'all' });
        navigation.navigate('TaskList', { tab: 'tasks' });
      },
    },
    {
      icon: 'flag-outline' as const,
      title: 'High priority',
      subtitle: `${highActiveCount} active remaining`,
      onPress: () => {
        setFilters({ priority: 'high', status: 'incomplete' });
        navigation.navigate('TaskList', { tab: 'tasks' });
      },
    },
    {
      icon: 'palette-outline' as const,
      title: 'Theme',
      subtitle: 'Warm Paper',
      onPress: () => {},
    },
    {
      icon: 'logout' as const,
      title: 'Sign out',
      subtitle: user?.email ?? 'Signed in',
      onPress: () => void logout(),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader email={user?.email} onLogout={() => void logout()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <FadeInView offsetY={10}>
          <View style={styles.hero}>
            <View style={styles.avatarWrap}>
              <UserAvatar email={user?.email} size={80} />
              <View style={styles.editBadge}>
                <MaterialCommunityIcons
                  name="pencil"
                  size={14}
                  color={appColors.onPrimary}
                />
              </View>
            </View>

            <Text style={styles.heroName}>{formatDisplayName(user?.email)}</Text>
            <Text style={styles.heroSubtitle}>{user?.email ?? ''}</Text>

            <View style={styles.handwrittenRow}>
              <Text style={styles.handwrittenText}>Steady progress</Text>
              <SparkleSunDoodle />
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={60} offsetY={10}>
          <View style={styles.metricsRow}>
            <View style={styles.metricCard}>
              <View style={styles.metricLabelRow}>
                <View style={[styles.dot, { backgroundColor: appColors.success }]} />
                <Text style={styles.metricLabel}>Completed</Text>
              </View>
              <Text style={styles.metricValue}>{completedCount}</Text>
              <Text style={styles.metricSub}>Tasks done</Text>
            </View>

            <View style={styles.metricCard}>
              <View style={styles.metricLabelRow}>
                <View style={[styles.dot, { backgroundColor: appColors.warning }]} />
                <Text style={styles.metricLabel}>Active</Text>
              </View>
              <Text style={styles.metricValue}>{activeCount}</Text>
              <Text style={styles.metricSub}>{highActiveCount} high priority</Text>
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={120} offsetY={10}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <View style={styles.listCard}>
              {preferences.map((item, index) => (
                <View key={item.title}>
                  {index > 0 ? <View style={styles.divider} /> : null}
                  <ScalePressable
                    pressedScale={0.985}
                    onPress={item.onPress}
                    style={styles.listRow}
                  >
                    <View style={styles.listRowLeft}>
                      <MaterialCommunityIcons
                        name={item.icon}
                        size={20}
                        color={appColors.muted}
                      />
                      <View>
                        <Text style={styles.rowTitle}>{item.title}</Text>
                        <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                      </View>
                    </View>
                    <MaterialCommunityIcons
                      name="chevron-right"
                      size={20}
                      color={appColors.muted}
                    />
                  </ScalePressable>
                </View>
              ))}
            </View>
          </View>
        </FadeInView>
      </ScrollView>

      <BottomNavBar
        activeTab="profile"
        onSelectTab={handleSelectTab}
        onAddPress={() => navigation.navigate('TaskForm', {})}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: appColors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: appSpacing.gutterXl,
    paddingTop: appSpacing.gutterXl,
    paddingBottom: appSpacing.gutterLg,
    gap: appSpacing.gutterXl,
  },
  hero: {
    alignItems: 'center',
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: appSpacing.gutterMd,
  },
  editBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: appColors.primaryButton,
    borderWidth: 2,
    borderColor: appColors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroName: {
    ...appTypography.headlineMd,
    color: appColors.text,
  },
  heroSubtitle: {
    ...appTypography.bodyMd,
    color: appColors.muted,
    marginTop: 2,
  },
  handwrittenRow: {
    marginTop: appSpacing.gutterSm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: appSpacing.gutterXs,
    transform: [{ rotate: '-2deg' }],
  },
  handwrittenText: {
    ...appTypography.handwrittenMd,
    color: appColors.muted,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: appSpacing.gutterMd,
  },
  metricCard: {
    flex: 1,
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.md,
    padding: appSpacing.gutterLg,
    gap: appSpacing.gutterXs,
  },
  metricLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  metricLabel: {
    ...appTypography.bodySm,
    color: appColors.muted,
  },
  metricValue: {
    ...appTypography.headlineLg,
    color: appColors.text,
    fontVariant: ['tabular-nums'],
  },
  metricSub: {
    ...appTypography.bodySm,
    color: appColors.muted,
  },
  section: {
    gap: appSpacing.gutterSm,
  },
  sectionTitle: {
    ...appTypography.labelMd,
    color: appColors.muted,
    paddingHorizontal: 4,
  },
  listCard: {
    backgroundColor: appColors.card,
    borderWidth: 1,
    borderColor: appColors.border,
    borderRadius: appRadius.md,
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: appColors.borderVariant,
  },
  listRow: {
    paddingHorizontal: appSpacing.gutterLg,
    paddingVertical: appSpacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: appSpacing.gutterMd,
  },
  rowTitle: {
    ...appTypography.titleMd,
    color: appColors.text,
  },
  rowSubtitle: {
    ...appTypography.bodySm,
    color: appColors.muted,
    fontVariant: ['tabular-nums'],
  },
});
