import React, { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { useLanguage } from './LanguageContext.jsx';
import { useAuth } from './AuthContext.jsx';
import { fetchAPI } from '../utils/api.js';
import { saveDeviceEndpoint } from '../utils/devicePush.js';

export function NotificationPermissionPrompt() {
  const { language } = useLanguage();
  const { user, accessToken } = useAuth();
  const [settings, setSettings] = useState(null);
  const [dismissedUid, setDismissedUid] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const uid = user?.uid;
  const eligible = Boolean(accessToken && ['donor', 'super_admin'].includes(user?.role));
  const arabic = language === 'ar';

  useEffect(() => {
    setSettings(null);
    setError(false);
    if (!eligible || dismissedUid === uid || !('serviceWorker' in navigator) || !('PushManager' in window) ||
        !('Notification' in window)) return;

    let active = true;
    async function prepare() {
      const result = await fetchAPI('/push/key');
      if (!result.success || !result.data.publicKey) return;
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (!active) return;
      setSettings({ uid, registration, publicKey: result.data.publicKey, enabled: Boolean(
        Notification.permission === 'granted' && subscription &&
        localStorage.getItem('bloodbank.push.owner') === uid
      ) });
    }
    void prepare().catch(() => {});
    return () => { active = false; };
  }, [dismissedUid, eligible, uid]);

  if (!eligible || dismissedUid === uid || settings?.uid !== uid ||
      Notification.permission === 'denied') return null;

  async function toggle() {
    setBusy(true);
    setError(false);
    const { registration, publicKey, enabled } = settings;
    try {
      if (!enabled && Notification.permission !== 'granted' &&
          await Notification.requestPermission() !== 'granted') return;
      let subscription = await registration.pushManager.getSubscription();
      if (enabled) {
        if (subscription) {
          const result = await fetchAPI('/push/subscription', {
            method: 'DELETE', body: JSON.stringify({ subscription: subscription.toJSON() }),
          });
          if (!result.success) throw new Error('Could not disable device alerts');
          await subscription.unsubscribe();
        }
        localStorage.removeItem('bloodbank.push.owner');
        saveDeviceEndpoint('');
      } else {
        const applicationServerKey = Uint8Array.from(
          atob(publicKey.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - publicKey.length % 4) % 4)),
          (character) => character.charCodeAt(0)
        );
        const currentKey = subscription?.options.applicationServerKey;
        if (subscription && (!currentKey ||
            new Uint8Array(currentKey).join(',') !== applicationServerKey.join(','))) {
          await subscription.unsubscribe();
          subscription = null;
        }
        subscription ??= await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey });
        const result = await fetchAPI('/push/subscription', {
          method: 'PUT', body: JSON.stringify({ subscription: subscription.toJSON(), language }),
        });
        if (!result.success) throw new Error('Could not enable device alerts');
        saveDeviceEndpoint(subscription.endpoint);
        localStorage.setItem('bloodbank.push.owner', uid);
      }
      setSettings({ ...settings, enabled: !enabled });
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 border-b border-red-100 bg-red-50 px-4 py-2 text-sm">
      <button type="button" onClick={toggle} disabled={busy}
        className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-3 py-2 font-semibold text-white disabled:opacity-60">
        {busy ? <span className="loading-ring loading-ring--small" aria-hidden="true" /> :
          <Bell className="h-4 w-4" aria-hidden="true" />}
        {settings.enabled
          ? (arabic ? 'إيقاف إشعارات الجهاز' : 'Turn off device notifications')
          : (arabic ? 'تفعيل إشعارات الجهاز' : 'Enable device notifications')}
      </button>
      <button
        type="button"
        onClick={() => setDismissedUid(uid)}
        aria-label={arabic ? 'إخفاء شريط الإشعارات' : 'Hide notification bar'}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-red-800 hover:bg-red-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      {error && <span role="alert" className="text-red-800">
        {arabic ? 'تعذّر تحديث إشعارات الجهاز. حاول مرة أخرى.' : 'Could not update device notifications. Try again.'}
      </span>}
    </div>
  );
}
