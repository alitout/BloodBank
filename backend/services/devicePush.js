import '../config/env.js';
import webpush from 'web-push';
import PushSubscription from '../models/PushSubscription.js';
import { Notification } from '../models/Notification.js';
import Request from '../models/Requests.js';
import Donation from '../models/Donation.js';
import ProfileRequest from '../models/ProfileRequest.js';
import User from '../models/User.js';

const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = process.env;
let configuredKey = null;
if (VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY && VAPID_SUBJECT) {
  try {
    webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
    configuredKey = VAPID_PUBLIC_KEY;
  } catch {
    console.warn('Web Push is disabled because the VAPID settings are invalid.');
  }
}
export const pushPublicKey = configuredKey;

const sections = {
  'pending-custom-hospitals': ['A hospital needs review.', 'يوجد مستشفى بحاجة إلى المراجعة.'],
  'blood-request-approvals': ['A blood request needs approval.', 'يوجد طلب دم بحاجة إلى الموافقة.'],
  'request-deletion-approvals': ['A request deletion needs review.', 'يوجد طلب حذف بحاجة إلى المراجعة.'],
  'request-edit-approvals': ['A request edit needs review.', 'يوجد تعديل طلب بحاجة إلى المراجعة.'],
  'profile-requests': ['A profile update needs review.', 'يوجد تحديث ملف شخصي بحاجة إلى المراجعة.'],
  'donation-confirmations': ['A donation needs confirmation.', 'يوجد تبرع بحاجة إلى التأكيد.'],
  'profile-verifications': ['An account needs verification.', 'يوجد حساب بحاجة إلى التحقق.'],
};

function pendingItem(row, section, date) {
  return {
    id: [section, row._id, date?.getTime()].filter(Boolean).join(':'),
    path: `/admin?tab=pending&section=${section}`,
    messages: sections[section],
  };
}

// These filters mirror the pending queues used by the admin bell.
async function adminItems() {
  const [requests, donations, profiles, accounts] = await Promise.all([
    Request.find({ $or: [
      { approvalStatus: 'pending' },
      { 'deletionRequest.status': 'pending' },
      { 'pendingEdit.status': 'pending' },
    ] }).select('approvalStatus hospitalSelectionType deletionRequest pendingEdit').lean(),
    Donation.find({ status: 'pending_admin_approval' }).select('donorCompletedAt').lean(),
    ProfileRequest.find({ status: 'pending' }).select('_id').lean(),
    User.find({ verifiedByAdmin: { $ne: true } }).select('_id').lean(),
  ]);
  return [
    ...requests.flatMap((request) => {
      const items = [];
      if (request.deletionRequest?.status === 'pending') {
        items.push(pendingItem(request, 'request-deletion-approvals', request.deletionRequest.requestedAt));
      } else if (request.approvalStatus === 'pending') {
        const section = request.hospitalSelectionType === 'other'
          ? 'pending-custom-hospitals' : 'blood-request-approvals';
        items.push(pendingItem(request, section));
      }
      if (request.pendingEdit?.status === 'pending') {
        items.push(pendingItem(request, 'request-edit-approvals', request.pendingEdit.requestedAt));
      }
      return items;
    }),
    ...donations.map((row) => pendingItem(row, 'donation-confirmations', row.donorCompletedAt)),
    ...profiles.map((row) => pendingItem(row, 'profile-requests')),
    ...accounts.map((row) => pendingItem(row, 'profile-verifications')),
  ];
}

async function donorItems(uid) {
  const rows = await Notification.find({ donorId: uid, adminId: null, expiresAt: { $gt: new Date() } })
    .select('requestId type').lean();
  return rows.map((row) => ({
    id: String(row._id),
    path: row.requestId && row.type !== 'request_deletion_approved'
      ? `/request-detail/${row.requestId}` : '/dashboard',
    messages: ['You have a new notification. Open Blood Bank to view it.',
      'لديك إشعار جديد. افتح بنك الدم للاطلاع عليه.'],
  }));
}

export function getBellItems(user) {
  if (user.role === 'super_admin') return adminItems();
  if (user.role === 'donor') return donorItems(user.uid);
  return [];
}

async function deliver(device, items) {
  const guard = { _id: device._id, uid: device.uid, updatedAt: device.updatedAt };
  const seen = new Set(device.seen);
  const current = [];
  for (const item of items) {
    if (!seen.has(item.id)) {
      if (!await PushSubscription.exists(guard)) return;
      try {
        await webpush.sendNotification({ endpoint: device.endpoint, keys: device.keys }, JSON.stringify({
          title: device.language === 'ar' ? 'بنك الدم' : 'Blood Bank',
          body: item.messages[device.language === 'ar' ? 1 : 0],
          tag: item.id,
          data: { path: item.path },
        }), { TTL: 3600, timeout: 6000 });
      } catch (error) {
        if ([404, 410].includes(error.statusCode)) {
          await PushSubscription.deleteOne(guard);
          return;
        }
        console.warn('Device notification delivery failed', error.statusCode || error.code || 'unknown');
        continue;
      }
    }
    current.push(item.id);
  }
  if (current.length !== seen.size || current.some((id) => !seen.has(id))) {
    await PushSubscription.updateOne(guard, { seen: current });
  }
}

export function startDevicePush() {
  if (!pushPublicKey) return;
  let running = false;
  const timer = setInterval(async () => {
    if (running) return;
    running = true;
    try {
      const snapshots = new Map();
      for await (const device of PushSubscription.find().lean().cursor()) {
        const user = await User.findOne({ uid: device.uid }).select('uid role').lean();
        if (!user || !['super_admin', 'donor'].includes(user.role)) {
          await PushSubscription.deleteOne({ _id: device._id, uid: device.uid });
          continue;
        }
        const key = user.role === 'super_admin' ? 'admin' : user.uid;
        if (!snapshots.has(key)) snapshots.set(key, await getBellItems(user));
        await deliver(device, snapshots.get(key));
      }
    } catch {
      console.warn('Could not check for device notifications. The next check will retry.');
    } finally {
      running = false;
    }
  }, 15000);
  timer.unref();
}
