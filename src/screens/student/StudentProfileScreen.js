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

export default function StudentProfileScreen({ navigation }) {
  const { currentUser, savedEventIds, registeredEventIds, logout } = useEvents();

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
        <Text style={styles.screenTitle}>Profile</Text>

        {/* Profile Header Card */}
        <View style={styles.profileCard}>
          <Image
            source={{ uri: currentUser?.avatar }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{currentUser?.name || 'Student'}</Text>
          <Text style={styles.email}>{currentUser?.email}</Text>
          <View style={styles.rolePill}>
            <Text style={styles.roleText}>Student Account</Text>
          </View>
        </View>

        {/* Account Info */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>Academic Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Department</Text>
            <Text style={styles.infoVal}>
              {currentUser?.department || 'Computer Science'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Semester</Text>
            <Text style={styles.infoVal}>
              {currentUser?.semester || '6th Semester'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Student ID</Text>
            <Text style={styles.infoVal}>
              {currentUser?.studentId || 'CS-2023-042'}
            </Text>
          </View>
        </View>

        {/* Shortcuts */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>Quick Shortcuts</Text>
          <TouchableOpacity
            style={styles.shortcutRow}
            onPress={() => navigation.navigate('My Events')}
            activeOpacity={0.75}
          >
            <View style={styles.shortcutLeft}>
              <View
                style={[
                  styles.shortcutIcon,
                  { backgroundColor: COLORS.successSoft },
                ]}
              >
                <Ionicons
                  name="ticket-outline"
                  size={18}
                  color={COLORS.success}
                />
              </View>
              <Text style={styles.shortcutTitle}>My Events</Text>
            </View>
            <View style={styles.shortcutRight}>
              <Text style={styles.countBadge}>{registeredEventIds.length}</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textMuted}
              />
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.shortcutRow}
            onPress={() => navigation.navigate('Saved')}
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
                  name="bookmark-outline"
                  size={18}
                  color={COLORS.accent}
                />
              </View>
              <Text style={styles.shortcutTitle}>Saved Events</Text>
            </View>
            <View style={styles.shortcutRight}>
              <Text style={styles.countBadge}>{savedEventIds.length}</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textMuted}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout */}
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
    borderColor: COLORS.accentSoft,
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
    backgroundColor: COLORS.sageSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.sage,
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
  shortcutRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  countBadge: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.textPrimary,
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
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
