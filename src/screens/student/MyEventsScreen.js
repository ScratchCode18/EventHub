import React, { useMemo } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useEvents } from '../../services/EventContext';
import { COLORS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY } from '../../theme';
import { formatEventDate } from '../../utils/dateUtils';
import { confirmAction } from '../../utils/confirmAction';
import EmptyState from '../../components/EmptyState';

export default function MyEventsScreen({ navigation }) {
  const { events, registeredEventIds, cancelRegistration } = useEvents();

  const myEvents = useMemo(
    () => events.filter((e) => registeredEventIds.includes(e.id)),
    [events, registeredEventIds]
  );

  const handleCancel = (event) => {
    confirmAction({
      title: 'Cancel Registration',
      message: `Remove your registration for "${event.title}"?`,
      confirmText: 'Cancel Registration',
      onConfirm: () => cancelRegistration(event.id),
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Events</Text>
        <Text style={styles.subtitle}>
          {myEvents.length} active{' '}
          {myEvents.length === 1 ? 'registration' : 'registrations'}
        </Text>
      </View>

      <FlatList
        data={myEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={
          myEvents.length === 0 ? styles.emptyContainer : styles.listContent
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate('EventDetails', { eventId: item.id })
            }
            style={styles.card}
          >
            <Image source={{ uri: item.coverImage }} style={styles.thumb} />
            <View style={styles.cardBody}>
              <View style={styles.statusRow}>
                <View style={styles.statusBadge}>
                  <Ionicons
                    name="checkmark-circle"
                    size={13}
                    color={COLORS.success}
                  />
                  <Text style={styles.statusText}>Confirmed</Text>
                </View>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>

              <Text style={styles.eventTitle} numberOfLines={2}>
                {item.title}
              </Text>

              <View style={styles.metaRow}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color={COLORS.accent}
                />
                <Text style={styles.metaText}>
                  {formatEventDate(item.date)} • {item.time}
                </Text>
              </View>

              <View style={styles.metaRow}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color={COLORS.textSecondary}
                />
                <Text style={styles.metaText} numberOfLines={1}>
                  {item.venue}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => handleCancel(item)}
                style={styles.cancelBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelText}>Cancel Registration</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="ticket-outline"
            title="No registrations yet"
            subtitle="When you register for campus workshops or festivals, your passes will appear here."
            actionLabel="Browse Events"
            onAction={() => navigation.navigate('Home')}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h1,
  },
  subtitle: {
    ...TYPOGRAPHY.bodySmall,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.card,
  },
  thumb: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  cardBody: {
    padding: SPACING.md,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs + 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.success,
  },
  categoryText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
  },
  eventTitle: {
    ...TYPOGRAPHY.h3,
    marginBottom: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  metaText: {
    ...TYPOGRAPHY.bodySmall,
    flex: 1,
  },
  cancelBtn: {
    marginTop: SPACING.sm + 2,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.errorSoft,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.error,
  },
});
