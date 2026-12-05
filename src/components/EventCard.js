import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY } from '../theme';
import { formatEventDate } from '../utils/dateUtils';

export default function EventCard({
  event,
  onPress,
  isSaved = false,
  onToggleSave,
  isRegistered = false,
  compact = false,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.card, compact && styles.compactCard]}
    >
      <View style={styles.imageWrapper}>
        <Image source={{ uri: event.coverImage }} style={styles.image} />
        <View style={styles.topRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{event.category}</Text>
          </View>

          {onToggleSave && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onToggleSave}
              style={styles.bookmarkBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={isSaved ? COLORS.accent : COLORS.textPrimary}
              />
            </TouchableOpacity>
          )}
        </View>

        {isRegistered && (
          <View style={styles.registeredBadge}>
            <Ionicons name="checkmark-circle" size={13} color={COLORS.white} />
            <Text style={styles.registeredText}>Registered</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.dateText}>
          {formatEventDate(event.date)} • {event.time}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {event.title}
        </Text>

        <View style={styles.footer}>
          <View style={styles.venueRow}>
            <Ionicons
              name="location-outline"
              size={14}
              color={COLORS.textSecondary}
            />
            <Text style={styles.venueText} numberOfLines={1}>
              {event.venue}
            </Text>
          </View>

          <View style={styles.seatsPill}>
            <Text style={styles.seatsText}>
              {event.availableSeats > 0
                ? `${event.availableSeats} seats`
                : 'Full'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  compactCard: {
    width: 280,
    marginRight: SPACING.md,
    marginBottom: 0,
  },
  imageWrapper: {
    height: 168,
    position: 'relative',
    backgroundColor: COLORS.surfaceAlt,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  topRow: {
    position: 'absolute',
    top: SPACING.sm + 4,
    left: SPACING.sm + 4,
    right: SPACING.sm + 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 0.3,
  },
  bookmarkBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  registeredBadge: {
    position: 'absolute',
    bottom: SPACING.sm + 2,
    left: SPACING.sm + 4,
    backgroundColor: COLORS.success,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  registeredText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
  },
  content: {
    padding: SPACING.md,
  },
  dateText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.accent,
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    ...TYPOGRAPHY.h3,
    marginBottom: SPACING.sm + 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  venueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  venueText: {
    ...TYPOGRAPHY.bodySmall,
    flex: 1,
  },
  seatsPill: {
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  seatsText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});
