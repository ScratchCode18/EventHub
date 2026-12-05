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
import { confirmAction } from '../../utils/confirmAction';

export default function OrganizerProfileScreen({ navigation }) {
  const { currentUser, events, logout } = useEvents();

  const handleLogout = () => {
    confirmAction({
      title: 'Log Out',
      message: 'Are you sure you want to log out of EventHub?',
      confirmText: 'Log Out',
      onConfirm: () => logout(),
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Organizer Profile</Text>

        <View style={styles.profileCard}>
          <Image
            source={{ uri: currentUser?.avatar }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{currentUser?.name || 'Admin'}</Text>
          <Text style={styles.email}>{currentUser?.email}</Text>
          <View style={styles.rolePill}>
            <Text style={styles.roleText}>Administrator / Organizer</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>Organization Details</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Department</Text>
            <Text style={styles.infoVal}>
              {currentUser?.department || 'Student Affairs & Events'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Title</Text>
            <Text style={styles.infoVal}>
              {currentUser?.title || 'Lead Event Coordinator'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Managed Events</Text>
            <Text style={styles.infoVal}>{events.length}</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>Quick Actions</Text>
          <TouchableOpacity
            style={styles.shortcutRow}
            onPress={() => navigation.navigate('CreateEvent')}
            activeOpacity={0.75}
          >
            <View style={styles.shortcutLeft}>
              <View
                style={[
                  styles.shortcutIcon,
                  { backgroundColor: COLORS.accentSoft },
                ]}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={18}
                  color={COLORS.accent}
                />
              </View>
              <Text style={styles.shortcutTitle}>Create New Event</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogout}
          activeOpacity={0.85}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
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
  screenTitle: {
    ...TYPOGRAPHY.h1,
    marginBottom: SPACING.lg,
  },
  profileCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.md,
    borderWidth: 3,
    borderColor: COLORS.lavenderSoft,
  },
  name: {
    ...TYPOGRAPHY.h2,
    marginBottom: 2,
  },
  email: {
    ...TYPOGRAPHY.bodySmall,
    marginBottom: SPACING.sm + 2,
  },
  rolePill: {
    backgroundColor: COLORS.lavenderSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.lavender,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  sectionLabel: {
    ...TYPOGRAPHY.label,
    marginBottom: SPACING.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs + 2,
  },
  infoKey: {
    ...TYPOGRAPHY.bodySmall,
  },
  infoVal: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  shortcutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs,
  },
  shortcutLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  shortcutIcon: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.errorSoft,
    height: 52,
    borderRadius: RADIUS.md,
    marginTop: SPACING.sm,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.error,
  },
});
