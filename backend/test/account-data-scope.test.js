import assert from "node:assert/strict";
import test from "node:test";
import Appointment from "../models/Appointment.js";
import AppointmentController from "../Controllers/Appointment/appointmentController.js";
import Request from "../models/Requests.js";
import RequestController from "../Controllers/Request/requestController.js";

test("appointment listing limits a donor to their own records and preserves the admin listing", async (t) => {
  const find = t.mock.method(Appointment, "find", async () => []);
  const res = { json(rows) { assert.deepEqual(rows, []); } };

  await AppointmentController.getAllAppointments({ user: { uid: "donor-1", role: "donor" } }, res);
  await AppointmentController.getAllAppointments({ user: { uid: "admin-1", role: "super_admin" } }, res);

  assert.deepEqual(find.mock.calls.map(({ arguments: [scope] }) => scope), [
    { donorId: "donor-1" },
    {},
  ]);
});

test("the request listing limits non-admin records to active, approved requests", async (t) => {
  const find = t.mock.method(Request, "find", () => ({ sort: async () => [] }));
  const res = { json(rows) { assert.deepEqual(rows, []); } };

  await RequestController.getAllRequesters({ user: { uid: "hospital-1", role: "hospital" } }, res);
  await RequestController.getAllRequesters({ user: { uid: "admin-1", role: "super_admin" } }, res);

  assert.deepEqual(find.mock.calls.map(({ arguments: [scope] }) => scope), [
    { status: "pending", approvalStatus: "approved" },
    {},
  ]);
});
