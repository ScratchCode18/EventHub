import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEvents } from '../../services/EventContext';
import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';
import EventCard from '../../components/EventCard';
import EmptyState from '../../components/EmptyState';

export default function SavedEventsScreen({ navigation }) {
  const {
    events,
    savedEventIds,
    registeredEventIds,
    toggleSaveEvent,
  } = useEvents();

  const savedEvents = useMemo(
    () => events.filter((e) => savedEventIds.includes(e.id)),
    [events, savedEventIds]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved Events</Text>
        <Text style={styles.subtitle}>
          {savedEvents.length}{' '}
          {savedEvents.length === 1 ? 'event' : 'events'} bookmarked
        </Text>
      </View>

      <FlatList
        data={savedEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={
          savedEvents.length === 0 ? styles.emptyContainer : styles.listContent
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isSaved
            isRegistered={registeredEventIds.includes(item.id)}
            onToggleSave={() => toggleSaveEvent(item.id)}
            onPress={() =>
              navigation.navigate('EventDetails', { eventId: item.id })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="bookmark-outline"
            title="No saved events yet"
            subtitle="Tap the bookmark icon on any event to save it here for quick access."
            actionLabel="Explore Events"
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
});
