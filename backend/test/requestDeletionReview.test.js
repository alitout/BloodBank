import assert from "node:assert/strict";
import test from "node:test";
import controller from "../Controllers/Request/requestController.js";
import Request from "../models/Requests.js";
import Donation from "../models/Donation.js";
import { Notification } from "../models/Notification.js";

const session = {};
const requester = {
  _id: "request-id",
  createdByUid: "donor-id",
  hospital: "Test hospital",
  status: "pending",
  assignedDonors: [],
  deletionRequest: { status: "pending" },
};

function mockReview(t, request) {
  t.mock.method(Request.db, "transaction", (callback) => callback(session));
  t.mock.method(Request, "findOne", () => ({
    session: async (value) => {
      assert.equal(value, session);
      return request;
    },
  }));
  const res = {
    statusCode: 200,
    status(value) { this.statusCode = value; return this; },
    json(value) { this.body = value; return this; },
  };
  const req = { params: { id: requester._id }, user: { uid: "admin" } };
  return { req, res };
}

test("approval blocks both assigned donors and existing donation records", async (t) => {
  const request = { ...requester, assignedDonors: [{ donorUid: "assigned" }] };
  const { req, res } = mockReview(t, request);
  const donationLookup = t.mock.method(Donation, "exists", () => ({
    session: async () => ({ _id: "donation-id" }),
  }));
  const deletion = t.mock.method(Request, "deleteOne", async () => ({ deletedCount: 1 }));
  await controller.approveRequestDeletion(req, res);
  assert.equal(res.statusCode, 409);
  assert.equal(res.body.code, "REQUEST_HAS_ASSIGNMENTS");
  assert.equal(donationLookup.mock.callCount(), 0);

  request.assignedDonors = [];
  await controller.approveRequestDeletion(req, res);
  assert.equal(res.statusCode, 409);
  assert.equal(res.body.code, "REQUEST_HAS_DONATIONS");
  assert.equal(deletion.mock.callCount(), 0);
});

test("approval deletes and creates the notification in the same transaction", async (t) => {
  const { req, res } = mockReview(t, requester);
  t.mock.method(Donation, "exists", () => ({ session: async () => null }));
  let deleted = false;
  t.mock.method(Request, "deleteOne", async (query, options) => {
    assert.equal(query["deletionRequest.status"], "pending");
    assert.equal(options.session, session);
    deleted = true;
    return { deletedCount: 1 };
  });
  t.mock.method(Notification, "updateMany", async (_query, _update, options) => {
    assert.equal(options.session, session);
  });
  const create = t.mock.method(Notification, "create", async ([notice], options) => {
    assert.equal(deleted, true);
    assert.equal(options.session, session);
    assert.equal(notice.type, "request_deletion_approved");
    assert.equal(notice.donorId, requester.createdByUid);
  });
  await controller.approveRequestDeletion(req, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.deleted, true);
  assert.equal(create.mock.callCount(), 1);
});

test("a decision against a processed deletion request returns a conflict", async (t) => {
  const { req, res } = mockReview(t, null);
  await controller.approveRequestDeletion(req, res);
  assert.equal(res.statusCode, 409);
});
