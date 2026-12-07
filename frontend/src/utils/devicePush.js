import { fetchAPI } from './api.js';

const endpointKey = 'bloodbank.push.endpoint';

export function saveDeviceEndpoint(endpoint) {
  localStorage.setItem(endpointKey, endpoint);
}

export function stopDevicePush() {
  const endpoint = localStorage.getItem(endpointKey);
  localStorage.removeItem(endpointKey);
  localStorage.removeItem('bloodbank.push.owner');

  if (endpoint) {
    void fetchAPI('/push/subscription', {
      method: 'DELETE',
      body: JSON.stringify({ subscription: { endpoint } }),
    });
  }

  if ('serviceWorker' in navigator) {
    void navigator.serviceWorker.getRegistration()
      .then((registration) => registration?.pushManager?.getSubscription())
      .then((subscription) => subscription?.unsubscribe())
      .catch(() => {});
  }
}
