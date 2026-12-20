/**
 * Notifikasi browser — sepenuhnya opt-in.
 * Catatan jujur: notifikasi ini dipicu oleh halaman yang sedang terbuka (tab aktif
 * atau di latar belakang). Jika tab/browser ditutup, notifikasi TIDAK akan muncul,
 * karena website ini tidak menggunakan server push.
 */
export type NotifSupport = 'unsupported' | 'default' | 'granted' | 'denied';

export function getNotificationSupport(): NotifSupport {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return Notification.permission as NotifSupport;
}

export async function requestNotificationPermission(): Promise<NotifSupport> {
  if (getNotificationSupport() === 'unsupported') return 'unsupported';
  try {
    const result = await Notification.requestPermission();
    return result as NotifSupport;
  } catch {
    return getNotificationSupport();
  }
}

export async function showNotification(title: string, body: string): Promise<boolean> {
  if (getNotificationSupport() !== 'granted') return false;
  const options: NotificationOptions = {
    body,
    icon: '/favicon.svg',
    badge: '/favicon.svg',
    tag: 't4j-reminder',
  };
  try {
    // Di Android/Chrome, `new Notification` tidak didukung — gunakan service worker bila ada.
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}
