import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES } from '../../data/mockData';
import { useEvents } from '../../services/EventContext';
import { COLORS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY } from '../../theme';
import { getGreeting, isUpcomingEvent } from '../../utils/dateUtils';
import CategoryChip from '../../components/CategoryChip';
import EventCard from '../../components/EventCard';
import EmptyState from '../../components/EmptyState';

export default function StudentHomeScreen({ navigation }) {
  const {
    events,
    currentUser,
    savedEventIds,
    registeredEventIds,
    toggleSaveEvent,
  } = useEvents();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const upcomingEvents = useMemo(
    () => events.filter((e) => isUpcomingEvent(e)),
    [events]
  );

  const featuredEvents = useMemo(
    () => upcomingEvents.filter((e) => e.featured),
    [upcomingEvents]
  );

  const filteredEvents = useMemo(() => {
    return upcomingEvents.filter((evt) => {
      const matchesCategory =
        selectedCategory === 'All' || evt.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.organizerName.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [upcomingEvents, selectedCategory, searchQuery]);

  const openDetails = (eventId) => {
    navigation.navigate('EventDetails', { eventId });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.greetingBox}>
            <Text style={styles.greetingText}>{getGreeting()},</Text>
            <Text style={styles.userName}>{currentUser?.name || 'Student'}</Text>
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

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color={COLORS.textSecondary}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events, venues, or societies..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons
                name="close-circle"
                size={18}
                color={COLORS.textMuted}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Promotional Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <View style={styles.promoTag}>
              <Text style={styles.promoTagText}>CAMPUS SPOTLIGHT</Text>
            </View>
            <Text style={styles.promoTitle}>Winter Festival & Tech Week</Text>
            <Text style={styles.promoSubtitle}>
              Discover 10+ curated workshops, hackathons, and cultural nights.
            </Text>
          </View>
          <View style={styles.promoIconBox}>
            <Ionicons name="sparkles" size={30} color={COLORS.accent} />
          </View>
        </View>

        {/* Featured Upcoming Section */}
        {featuredEvents.length > 0 && !searchQuery && selectedCategory === 'All' && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Featured Upcoming</Text>
              <Text style={styles.sectionMeta}>
                {featuredEvents.length} highlighted
              </Text>
            </View>
            <FlatList
              data={featuredEvents}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.horizontalList}
              renderItem={({ item }) => (
                <EventCard
                  event={item}
                  compact
                  isSaved={savedEventIds.includes(item.id)}
                  isRegistered={registeredEventIds.includes(item.id)}
                  onToggleSave={() => toggleSaveEvent(item.id)}
                  onPress={() => openDetails(item.id)}
                />
              )}
            />
          </View>
        )}

        {/* Categories */}
        <View style={styles.section}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesRow}
          >
            {CATEGORIES.map((category) => (
              <CategoryChip
                key={category}
                label={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Upcoming Events List */}
        <View style={styles.listSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === 'All'
                ? 'Upcoming Events'
                : selectedCategory}
            </Text>
            <Text style={styles.sectionMeta}>
              {filteredEvents.length} events
            </Text>
          </View>

          {filteredEvents.length === 0 ? (
            <EmptyState
              icon="search-outline"
              title="No matching events"
              subtitle="Try adjusting your search or selecting a different category."
              actionLabel="Reset Filters"
              onAction={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            />
          ) : (
            filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isSaved={savedEventIds.includes(event.id)}
                isRegistered={registeredEventIds.includes(event.id)}
                onToggleSave={() => toggleSaveEvent(event.id)}
                onPress={() => openDetails(event.id)}
              />
            ))
          )}
        </View>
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
    paddingBottom: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  greetingBox: {
    flex: 1,
  },
  greetingText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
  userName: {
    ...TYPOGRAPHY.h1,
    marginTop: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    paddingHorizontal: SPACING.md,
    height: 50,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
    ...SHADOWS.card,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  promoBanner: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.textPrimary,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  promoContent: {
    flex: 1,
    paddingRight: SPACING.md,
  },
  promoTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(240, 100, 69, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
    marginBottom: SPACING.xs + 2,
  },
  promoTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: 0.8,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.72)',
    lineHeight: 18,
  },
  promoIconBox: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm + 4,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
  },
  sectionMeta: {
    ...TYPOGRAPHY.caption,
  },
  horizontalList: {
    paddingHorizontal: SPACING.lg,
  },
  categoriesRow: {
    paddingHorizontal: SPACING.lg,
  },
  listSection: {
    paddingHorizontal: 0,
  },
});
