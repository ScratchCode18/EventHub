import React from 'react';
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
import { formatEventDate } from '../../utils/dateUtils';
import { confirmAction, notifyUser } from '../../utils/confirmAction';
import PrimaryButton from '../../components/PrimaryButton';

export default function EventDetailsScreen({ route, navigation }) {
  const { eventId } = route.params;
  const {
    events,
    savedEventIds,
    registeredEventIds,
    toggleSaveEvent,
    registerForEvent,
    cancelRegistration,
  } = useEvents();

  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.missingBox}>
          <Text style={TYPOGRAPHY.h2}>Event not found</Text>
          <PrimaryButton
            title="Go Back"
            onPress={() => navigation.goBack()}
            style={{ marginTop: SPACING.md }}
          />
        </View>
      </SafeAreaView>
    );
  }

  const isSaved = savedEventIds.includes(event.id);
  const isRegistered = registeredEventIds.includes(event.id);
  const isFull = event.availableSeats <= 0 && !isRegistered;

  const handleRegistrationPress = () => {
    if (isRegistered) {
      confirmAction({
        title: 'Cancel Registration',
        message: `Are you sure you want to cancel your spot for "${event.title}"?`,
        confirmText: 'Cancel Registration',
        onConfirm: async () => {
          await cancelRegistration(event.id);
        },
      });
    } else {
      if (isFull) {
        notifyUser({
          title: 'Event Full',
          message: 'Sorry, no seats are currently available.',
        });
        return;
      }
      registerForEvent(event.id).then((ok) => {
        if (ok) {
          notifyUser({
            title: 'Registration Confirmed',
            message: `You are registered for "${event.title}".`,
          });
        }
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Cover Image */}
        <View style={styles.coverWrapper}>
          <Image source={{ uri: event.coverImage }} style={styles.coverImage} />
          <SafeAreaView edges={['top']} style={styles.topOverlay}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.circleBtn}
              activeOpacity={0.85}
            >
              <Ionicons
                name="arrow-back"
                size={22}
                color={COLORS.textPrimary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleSaveEvent(event.id)}
              style={styles.circleBtn}
              activeOpacity={0.85}
            >
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={isSaved ? COLORS.accent : COLORS.textPrimary}
              />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <View style={styles.badgeRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{event.category}</Text>
            </View>
            {isRegistered && (
              <View style={styles.registeredPill}>
                <Ionicons
                  name="checkmark-circle"
                  size={14}
                  color={COLORS.success}
                />
                <Text style={styles.registeredPillText}>Registered</Text>
              </View>
            )}
          </View>

          <Text style={styles.title}>{event.title}</Text>

          {/* Info Cards */}
          <View style={styles.metaCard}>
            <View style={styles.metaRow}>
              <View style={styles.metaIconBox}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={COLORS.accent}
                />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>Date & Time</Text>
                <Text style={styles.metaValue}>
                  {formatEventDate(event.date)} • {event.time}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <View style={styles.metaIconBox}>
                <Ionicons
                  name="location-outline"
                  size={20}
                  color={COLORS.accent}
                />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>Venue</Text>
                <Text style={styles.metaValue}>{event.venue}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <View style={styles.metaIconBox}>
                <Ionicons
                  name="people-outline"
                  size={20}
                  color={COLORS.accent}
                />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>Availability</Text>
                <Text style={styles.metaValue}>
                  {event.availableSeats} of {event.totalCapacity} seats remaining
                </Text>
              </View>
            </View>
          </View>

          {/* Organizer */}
          <View style={styles.organizerCard}>
            <View style={styles.organizerAvatar}>
              <Ionicons
                name="business-outline"
                size={20}
                color={COLORS.lavender}
              />
            </View>
            <View style={styles.organizerInfo}>
              <Text style={styles.organizerLabel}>Organized by</Text>
              <Text style={styles.organizerName}>{event.organizerName}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descSection}>
            <Text style={styles.sectionHeading}>About this event</Text>
            <Text style={styles.description}>{event.description}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => toggleSaveEvent(event.id)}
          style={styles.saveSquareBtn}
          activeOpacity={0.85}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={isSaved ? COLORS.accent : COLORS.textPrimary}
          />
        </TouchableOpacity>
        <PrimaryButton
          title={
            isRegistered
              ? 'Registered • Tap to Cancel'
              : isFull
              ? 'Event Full'
              : 'Register Now'
          }
          variant={isRegistered ? 'success' : 'primary'}
          disabled={isFull}
          onPress={handleRegistrationPress}
          style={styles.registerBtn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  missingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  coverWrapper: {
    height: 290,
    backgroundColor: COLORS.surfaceAlt,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  body: {
    padding: SPACING.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  categoryBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.accent,
  },
  registeredPill: {
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  registeredPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.success,
  },
  title: {
    ...TYPOGRAPHY.h1,
    fontSize: 26,
    lineHeight: 32,
    marginBottom: SPACING.lg,
  },
  metaCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  metaIconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaTextBox: {
    flex: 1,
  },
  metaLabel: {
    ...TYPOGRAPHY.caption,
    marginBottom: 2,
  },
  metaValue: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  organizerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  organizerAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  organizerInfo: {
    flex: 1,
  },
  organizerLabel: {
    ...TYPOGRAPHY.caption,
  },
  organizerName: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
  },
  descSection: {
    marginBottom: SPACING.md,
  },
  sectionHeading: {
    ...TYPOGRAPHY.h3,
    marginBottom: SPACING.sm,
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  saveSquareBtn: {
    width: 50,
    height: 50,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  registerBtn: {
    flex: 1,
  },
});
