import { Alert, Linking } from 'react-native';

export const linkingService = {
  async openPhone(phoneNumber: string): Promise<boolean> {
    const cleanNumber = phoneNumber.replace(/[^0-9+]/g, '');
    const url = `tel:${cleanNumber}`;
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return true;
      } else {
        Alert.alert(
          'Phone Dialer Unavailable',
          `Cannot launch dialer. Please dial directly: ${phoneNumber}`
        );
        return false;
      }
    } catch {
      Alert.alert('Notice', `Please call our office at: ${phoneNumber}`);
      return false;
    }
  },

  async openWhatsApp(phoneNumber: string, message?: string): Promise<boolean> {
    // Strip non-numeric characters for wa.me URL
    const digitsOnly = phoneNumber.replace(/[^0-9]/g, '');
    const textParam = message ? `?text=${encodeURIComponent(message)}` : '';
    const url = `https://wa.me/${digitsOnly}${textParam}`;

    try {
      await Linking.openURL(url);
      return true;
    } catch {
      Alert.alert(
        'WhatsApp Not Available',
        `Unable to open WhatsApp automatically. Please message +${digitsOnly} directly.`
      );
      return false;
    }
  },

  async openEmail(email: string, subject?: string, body?: string): Promise<boolean> {
    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    const query = params.length > 0 ? `?${params.join('&')}` : '';
    const url = `mailto:${email}${query}`;

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return true;
      } else {
        Alert.alert('Email App Unavailable', `Please write to: ${email}`);
        return false;
      }
    } catch {
      Alert.alert('Notice', `Please email us at: ${email}`);
      return false;
    }
  },

  async openWebUrl(url: string): Promise<boolean> {
    try {
      await Linking.openURL(url);
      return true;
    } catch {
      Alert.alert('Browser Error', `Could not open webpage: ${url}`);
      return false;
    }
  },
};
