import express from 'express';
import RequestController from '../../Controllers/Request/requestController.js';
import { requireResolvedDonorProfile, verifyAccessToken, verifyAdminToken, verifyDonorToken, verifyDonorOrAdminToken, verifyVerifiedDonorToken } from '../../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyAccessToken, RequestController.getAllRequesters);
router.post('/', verifyVerifiedDonorToken, RequestController.createRequester);

router.get('/available-requests', verifyDonorToken, RequestController.getAvailableRequests);
router.get('/assigned-requests', verifyDonorToken, RequestController.getAssignedRequests);
router.get('/donation-history', verifyDonorToken, RequestController.getDonationHistory);
router.get('/notifications', verifyDonorToken, RequestController.getDonorNotifications);
router.patch('/notifications/:notificationId/read', verifyDonorToken, RequestController.markNotificationAsRead);

router.get('/all-donations', verifyAdminToken, RequestController.getAllDonations);
router.get("/admin/pending-approval", verifyAdminToken, RequestController.getPendingRequestApprovals);
router.patch("/admin/:id/approve", verifyAdminToken, RequestController.approveRequest);
router.patch("/admin/:id/reject", verifyAdminToken, RequestController.rejectRequest);
router.post("/admin/:id/register-custom-hospital", verifyAdminToken, RequestController.registerCustomHospital);
router.get('/my-requests', verifyDonorToken, RequestController.getMyRequests);
router.get("/admin/pending-edits", verifyAdminToken, RequestController.getPendingRequestEdits);
router.patch("/admin/:id/edit/approve", verifyAdminToken, RequestController.approveRequestEdit);
router.patch("/admin/:id/edit/reject", verifyAdminToken, RequestController.rejectRequestEdit);

router.get("/admin/pending-deletions", verifyAdminToken, RequestController.getPendingRequestDeletions);
router.patch("/admin/:id/deletion/approve", verifyAdminToken, RequestController.approveRequestDeletion);
router.patch("/admin/:id/deletion/reject", verifyAdminToken, RequestController.rejectRequestDeletion);

router.post("/:id/edit-request", verifyVerifiedDonorToken, RequestController.submitRequestEdit);
router.post("/:id/delete-request", verifyDonorToken, RequestController.submitRequestDeletion);

router.get('/:id', verifyDonorOrAdminToken, RequestController.getRequesterById);
router.patch("/:id", verifyAdminToken, RequestController.updateRequester);

router.patch('/:id/assign', verifyAdminToken, RequestController.assignRequestToDonor);
router.post('/:id/assign-self', verifyVerifiedDonorToken, requireResolvedDonorProfile, RequestController.assignSelfToRequest);
router.patch('/:id/cancel-assignment', verifyVerifiedDonorToken, RequestController.cancelAssignment);

export default router;
