import React, { useMemo } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useEvents } from '../../services/EventContext';
import { COLORS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY } from '../../theme';
import { formatEventDate, isUpcomingEvent } from '../../utils/dateUtils';
import PrimaryButton from '../../components/PrimaryButton';

export default function OrganizerDashboardScreen({ navigation }) {
  const { events, currentUser } = useEvents();

  const stats = useMemo(() => {
    const total = events.length;
    const upcoming = events.filter((e) => isUpcomingEvent(e)).length;
    const past = total - upcoming;
    const totalRegistrations = events.reduce(
      (sum, e) => sum + Math.max(0, e.totalCapacity - e.availableSeats),
      0
    );
    return { total, upcoming, past, totalRegistrations };
  }, [events]);

  const recentEvents = useMemo(() => events.slice(0, 5), [events]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.roleLabel}>ORGANIZER STUDIO</Text>
            <Text style={styles.welcomeTitle}>
              Welcome, {currentUser?.name || 'Admin'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile')}
            activeOpacity={0.85}
          >
            <Image
              source={{ uri: currentUser?.avatar }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: COLORS.surface }]}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: COLORS.accentSoft },
              ]}
            >
              <Ionicons name="calendar" size={20} color={COLORS.accent} />
            </View>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total Events</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: COLORS.surface }]}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: COLORS.successSoft },
              ]}
            >
              <Ionicons name="trending-up" size={20} color={COLORS.success} />
            </View>
            <Text style={styles.statValue}>{stats.upcoming}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: COLORS.surface }]}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: COLORS.lavenderSoft },
              ]}
            >
              <Ionicons
                name="time-outline"
                size={20}
                color={COLORS.lavender}
              />
            </View>
            <Text style={styles.statValue}>{stats.past}</Text>
            <Text style={styles.statLabel}>Past Events</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: COLORS.surface }]}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: COLORS.sageSoft },
              ]}
            >
              <Ionicons name="people" size={20} color={COLORS.sage} />
            </View>
            <Text style={styles.statValue}>{stats.totalRegistrations}</Text>
            <Text style={styles.statLabel}>Registrations</Text>
          </View>
        </View>

        {/* Create Event CTA */}
        <PrimaryButton
          title="Create New Event"
          icon={<Ionicons name="add-circle-outline" size={20} color={COLORS.white} />}
          onPress={() => navigation.navigate('CreateEvent')}
          style={styles.createBtn}
        />

        {/* Managed Events Preview */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Managed Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Manage Events')}>
            <Text style={styles.seeAllText}>Manage All</Text>
          </TouchableOpacity>
        </View>

        {recentEvents.map((evt) => (
          <TouchableOpacity
            key={evt.id}
            activeOpacity={0.88}
            onPress={() =>
              navigation.navigate('EditEvent', { eventId: evt.id })
            }
            style={styles.eventRow}
          >
            <Image source={{ uri: evt.coverImage }} style={styles.eventThumb} />
            <View style={styles.eventInfo}>
              <Text style={styles.eventDate}>
                {formatEventDate(evt.date)} • {evt.category}
              </Text>
              <Text style={styles.eventTitle} numberOfLines={1}>
                {evt.title}
              </Text>
              <Text style={styles.eventVenue} numberOfLines={1}>
                {evt.venue}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  roleLabel: {
    ...TYPOGRAPHY.label,
    color: COLORS.accent,
    marginBottom: 2,
  },
  welcomeTitle: {
    ...TYPOGRAPHY.h1,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  statCard: {
    width: '47%',
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  statValue: {
    ...TYPOGRAPHY.h1,
    fontSize: 26,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
    marginTop: 2,
  },
  createBtn: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
  },
  seeAllText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.accent,
    fontWeight: '700',
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.sm + 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm + 4,
    gap: SPACING.md,
    ...SHADOWS.card,
  },
  eventThumb: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceAlt,
  },
  eventInfo: {
    flex: 1,
  },
  eventDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.accent,
    fontWeight: '700',
  },
  eventTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
    marginVertical: 2,
  },
  eventVenue: {
    ...TYPOGRAPHY.caption,
  },
});
