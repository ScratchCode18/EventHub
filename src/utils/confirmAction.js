import { Alert, Platform } from 'react-native';

export function confirmAction({ title, message, confirmText = 'Confirm', onConfirm }) {
  if (Platform.OS === 'web') {
    const confirmed = window.confirm(`${title}\n\n${message}`);
    if (confirmed && onConfirm) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    {
      text: confirmText,
      style: 'destructive',
      onPress: onConfirm,
    },
  ]);
}

export function notifyUser({ title, message, onOk }) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    if (onOk) onOk();
    return;
  }

  Alert.alert(title, message, [
    { text: 'OK', onPress: onOk },
  ]);
}
