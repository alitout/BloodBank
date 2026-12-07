import express from 'express';
import PushSubscription from '../../models/PushSubscription.js';
import { verifyDonorOrAdminToken } from '../../middleware/authMiddleware.js';
import { getBellItems, pushPublicKey } from '../../services/devicePush.js';

const router = express.Router();
router.use(verifyDonorOrAdminToken);

// Only accept endpoints issued by supported browser push services.
function validEndpoint(endpoint) {
  if (typeof endpoint !== 'string' || endpoint.length > 2048) return false;
  try {
    const url = new URL(endpoint);
    const host = url.hostname;
    return url.protocol === 'https:' && !url.port && !url.username && !url.password && !url.hash &&
      (['fcm.googleapis.com', 'updates.push.services.mozilla.com', 'web.push.apple.com'].includes(host) ||
        host.endsWith('.push.apple.com') || host.endsWith('.notify.windows.com'));
  } catch {
    return false;
  }
}

router.get('/key', (req, res) => {
  res.json({ publicKey: pushPublicKey || null });
});

router.put('/subscription', async (req, res, next) => {
  const { subscription, language } = req.body || {};
  const { endpoint, keys } = subscription || {};
  if (!pushPublicKey) return res.status(503).json({ error: 'Device notifications are not configured' });
  if (!validEndpoint(endpoint) || typeof keys?.p256dh !== 'string' ||
      typeof keys?.auth !== 'string' || !/^[A-Za-z0-9_-]{87}$/.test(keys.p256dh) ||
      !/^[A-Za-z0-9_-]{22}$/.test(keys.auth)) {
    return res.status(400).json({ error: 'Invalid push subscription' });
  }
  try {
    const uid = req.user.uid;
    const existing = await PushSubscription.findOne({ endpoint }).select('uid');
    const values = { uid, keys, language: language === 'ar' ? 'ar' : 'en' };
    if (existing?.uid !== uid) values.seen = (await getBellItems(req.user)).map(({ id }) => id);
    await PushSubscription.updateOne({ endpoint }, { $set: values }, { upsert: true });
    res.json({ enabled: true });
  } catch (error) {
    next(error);
  }
});

router.delete('/subscription', async (req, res, next) => {
  const endpoint = req.body?.subscription?.endpoint;
  if (typeof endpoint !== 'string') return res.status(400).json({ error: 'Missing push endpoint' });
  try {
    await PushSubscription.deleteOne({ uid: req.user.uid, endpoint });
    res.json({ enabled: false });
  } catch (error) {
    next(error);
  }
});

export default router;
