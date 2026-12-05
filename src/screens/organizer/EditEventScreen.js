import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, COVER_IMAGE_PRESETS } from '../../data/mockData';
import { useEvents } from '../../services/EventContext';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../theme';
import { notifyUser } from '../../utils/confirmAction';
import PrimaryButton from '../../components/PrimaryButton';

const EVENT_CATEGORIES = CATEGORIES.filter((c) => c !== 'All');

export default function EditEventScreen({ route, navigation }) {
  const { eventId } = route.params;
  const { events, updateEvent } = useEvents();
  const existing = events.find((e) => e.id === eventId);

  const [title, setTitle] = useState(existing?.title || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [date, setDate] = useState(existing?.date || '');
  const [time, setTime] = useState(existing?.time || '');
  const [venue, setVenue] = useState(existing?.venue || '');
  const [category, setCategory] = useState(
    existing?.category || EVENT_CATEGORIES[0]
  );
  const [seats, setSeats] = useState(
    existing ? String(existing.availableSeats) : '50'
  );
  const [coverImage, setCoverImage] = useState(
    existing?.coverImage || COVER_IMAGE_PRESETS[0].url
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!existing) {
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

  const handleUpdate = async () => {
    setError('');
    if (!title.trim() || !description.trim() || !date.trim() || !time.trim() || !venue.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    const parsedSeats = parseInt(seats, 10);
    if (Number.isNaN(parsedSeats) || parsedSeats < 0) {
      setError('Available seats must be 0 or greater.');
      return;
    }

    setLoading(true);
    const result = await updateEvent(eventId, {
      title: title.trim(),
      description: description.trim(),
      date: date.trim(),
      time: time.trim(),
      venue: venue.trim(),
      category,
      availableSeats: parsedSeats,
      totalCapacity: Math.max(existing.totalCapacity, parsedSeats),
      coverImage,
    });
    setLoading(false);

    if (result.success) {
      notifyUser({
        title: 'Event Updated',
        message: 'Your changes have been saved.',
        onOk: () => navigation.goBack(),
      });
    } else {
      setError(result.error || 'Could not update event.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="close" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.topTitle}>Edit Event</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {error ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={18} color={COLORS.error} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Cover Image</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.presetRow}
          >
            {COVER_IMAGE_PRESETS.map((preset) => {
              const selected = coverImage === preset.url;
              return (
                <TouchableOpacity
                  key={preset.id}
                  onPress={() => setCoverImage(preset.url)}
                  style={[
                    styles.presetCard,
                    selected && styles.presetCardSelected,
                  ]}
                  activeOpacity={0.85}
                >
                  <Image
                    source={{ uri: preset.url }}
                    style={styles.presetImg}
                  />
                  <Text style={styles.presetLabel}>{preset.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.label}>Event Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryWrap}>
            {EVENT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setCategory(cat)}
                  style={[styles.catChip, active && styles.catChipActive]}
                >
                  <Text
                    style={[
                      styles.catChipText,
                      active && styles.catChipTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                value={date}
                onChangeText={setDate}
              />
            </View>
            <View style={styles.half}>
              <Text style={styles.label}>Available Seats</Text>
              <TextInput
                style={styles.input}
                value={seats}
                onChangeText={setSeats}
                keyboardType="numeric"
              />
            </View>
          </View>

          <Text style={styles.label}>Time</Text>
          <TextInput
            style={styles.input}
            value={time}
            onChangeText={setTime}
          />

          <Text style={styles.label}>Venue</Text>
          <TextInput
            style={styles.input}
            value={venue}
            onChangeText={setVenue}
          />

          <View style={styles.btnRow}>
            <PrimaryButton
              title="Cancel"
              variant="outline"
              onPress={() => navigation.goBack()}
              style={styles.halfBtn}
            />
            <PrimaryButton
              title="Update Event"
              onPress={handleUpdate}
              loading={loading}
              style={styles.halfBtn}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  missingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    ...TYPOGRAPHY.h3,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.errorSoft,
    padding: SPACING.sm + 4,
    borderRadius: RADIUS.sm,
    marginBottom: SPACING.md,
  },
  errorText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.error,
    flex: 1,
  },
  label: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
    marginTop: SPACING.sm,
  },
  presetRow: {
    marginBottom: SPACING.sm,
  },
  presetCard: {
    width: 110,
    marginRight: SPACING.sm + 2,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: COLORS.surface,
  },
  presetCardSelected: {
    borderColor: COLORS.accent,
  },
  presetImg: {
    width: '100%',
    height: 68,
    resizeMode: 'cover',
  },
  presetLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textPrimary,
    padding: 6,
    textAlign: 'center',
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    height: 48,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  textArea: {
    height: 104,
    paddingTop: SPACING.sm + 4,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  catChipActive: {
    backgroundColor: COLORS.textPrimary,
    borderColor: COLORS.textPrimary,
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  catChipTextActive: {
    color: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  half: {
    flex: 1,
  },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  halfBtn: {
    flex: 1,
  },
});
