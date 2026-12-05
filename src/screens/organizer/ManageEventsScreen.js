import React from 'react';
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

export default function ManageEventsScreen({ navigation }) {
  const { events, deleteEvent } = useEvents();

  const handleDelete = (event) => {
    confirmAction({
      title: 'Delete Event',
      message: `Are you sure you want to permanently delete "${event.title}"?`,
      confirmText: 'Delete',
      onConfirm: async () => {
        await deleteEvent(event.id);
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Manage Events</Text>
          <Text style={styles.subtitle}>{events.length} total events</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('CreateEvent')}
          style={styles.addBtn}
          activeOpacity={0.85}
        >
          <Ionicons name="add" size={22} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        contentContainerStyle={
          events.length === 0 ? styles.emptyContainer : styles.listContent
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.coverImage }} style={styles.image} />
            <View style={styles.cardBody}>
              <Text style={styles.dateText}>
                {formatEventDate(item.date)} • {item.category}
              </Text>
              <Text style={styles.eventTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.venueText} numberOfLines={1}>
                {item.venue}
              </Text>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('EditEvent', { eventId: item.id })
                  }
                  style={styles.editBtn}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name="create-outline"
                    size={16}
                    color={COLORS.textPrimary}
                  />
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleDelete(item)}
                  style={styles.deleteBtn}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name="trash-outline"
                    size={16}
                    color={COLORS.error}
                  />
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="calendar-outline"
            title="No events created"
            subtitle="Create your first university event to get started."
            actionLabel="Create Event"
            onAction={() => navigation.navigate('CreateEvent')}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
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
  image: {
    width: '100%',
    height: 130,
    resizeMode: 'cover',
  },
  cardBody: {
    padding: SPACING.md,
  },
  dateText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.accent,
    fontWeight: '700',
    marginBottom: 4,
  },
  eventTitle: {
    ...TYPOGRAPHY.h3,
    marginBottom: 4,
  },
  venueText: {
    ...TYPOGRAPHY.bodySmall,
    marginBottom: SPACING.md,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm + 4,
  },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceAlt,
  },
  editText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  deleteBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.errorSoft,
  },
  deleteText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.error,
  },
});
