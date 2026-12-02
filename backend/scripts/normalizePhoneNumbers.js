import mongoose from "mongoose";
import { env } from "../config/env.js";
import { normalizePhoneNumber } from "../utils/phoneNumber.js";

const apply = process.argv.includes("--apply");

async function planCollection(collection, field, { unique = false, filter = {} } = {}) {
  const changes = [];
  const invalid = [];
  const groups = new Map();
  const projection = { [field]: 1, ...(collection.collectionName === "hospitals" ? { contact: 1 } : {}) };
  for await (const document of collection.find(filter, { projection })) {
    const stored = field === "changes.phone" ? document.changes.phone : document[field];
    const source = field === "phoneNumber" ? stored || document.contact : stored;
    let normalized;
    try {
      normalized = normalizePhoneNumber(source);
    } catch {
      invalid.push(String(document._id));
      continue;
    }
    if (unique) {
      if (!groups.has(normalized)) groups.set(normalized, []);
      groups.get(normalized).push(String(document._id));
    }
    if (stored !== normalized) changes.push({ id: document._id, stored, normalized });
  }
  const duplicates = [...groups.values()].filter((ids) => ids.length > 1);
  return { collection, field, changes, invalid, duplicates };
}

try {
  // Use raw collections so the audit does not build indexes on unclean data.
  await mongoose.connect(env.MONGODB_URI, { autoIndex: false });
  const db = mongoose.connection.db;
  const plans = await Promise.all([
    planCollection(db.collection("users"), "phone", { unique: true }),
    planCollection(db.collection("hospitals"), "phoneNumber", { unique: true }),
    planCollection(db.collection("profilerequests"), "changes.phone", { filter: { "changes.phone": { $exists: true } } }),
  ]);
  for (const { collection, changes, invalid, duplicates } of plans) {
    console.log(JSON.stringify({
      collection: collection.collectionName,
      toNormalize: changes.length,
      invalidRecordIds: invalid,
      duplicateRecordIdGroups: duplicates,
    }, null, 2));
  }

  if (plans.some(({ invalid, duplicates }) => invalid.length || duplicates.length)) {
    throw new Error("Resolve the reported records before applying the migration. No records were changed.");
  }

  if (apply) {
    for (const { collection, field, changes } of plans) {
      for (const { id, stored, normalized } of changes) {
        const result = await collection.updateOne(
          { _id: id, [field]: stored === undefined ? { $exists: false } : stored },
          { $set: { [field]: normalized } },
        );
        if (result.matchedCount !== 1) {
          throw new Error(`A ${collection.collectionName} record changed during migration. Stop writes and rerun the audit.`);
        }
      }
    }
    await db.collection("hospitals").createIndex({ phoneNumber: 1 }, { unique: true });
    console.log("Phone numbers normalized and the hospital phone index is active.");
  } else {
    console.log("Dry run complete. Rerun with --apply to write changes.");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
