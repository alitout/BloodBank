import { randomUUID } from "node:crypto";
import { InvalidPhoneNumberError, isHospitalPhoneConflict, normalizePhoneNumber } from "../../utils/phoneNumber.js";
import Hospital from '../../models/Hospital.js';

// Get all hospitals
const getAllHospitals = async (req, res) => {
  try {
    //console.log('[HOSPITAL] Fetching all hospitals...');
    const hospitals = await Hospital.find({});
    //console.log(`[HOSPITAL] Found ${hospitals.length} hospitals`);
    res.json(hospitals);
  } catch (error) {
    console.error('[HOSPITAL] Error fetching hospitals:', error.message);
    res.status(500).json({ error: error.message });
  }
};

// Create hospital
const createHospital = async (req, res) => {
  try {
    const {
      name,
      location,
      contact,
      phoneNumber,
      address
    } = req.body;

    const newHospital = new Hospital({
      id: `hosp-${randomUUID()}`,
      name,
      location,
      phoneNumber: normalizePhoneNumber(phoneNumber ?? contact),
      address,
      verified: true
    });

    await newHospital.save();

    res.status(201).json({
      message: 'Hospital created',
      hospital: newHospital
    });
  } catch (error) {
    if (isHospitalPhoneConflict(error)) {
      return res.status(409).json({ error: "A hospital with this phone number already exists." });
    }
    if (error instanceof InvalidPhoneNumberError || error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    console.error(
      '[HOSPITAL] Error creating hospital:',
      error.message
    );

    res.status(500).json({
      error: error.message
    });
  }
};

// Update hospital
const updateHospital = async (req, res) => {
  try {
    const { id } = req.params;

    const allowedUpdates = [
      'name',
      'location',
      'phoneNumber',
      'address',
      'verified'
    ];

    const updateData = Object.fromEntries(
      Object.entries(req.body).filter(([key]) =>
        allowedUpdates.includes(key)
      )
    );

    // Temporary backward compatibility
    if (req.body.contact !== undefined && updateData.phoneNumber === undefined) {
      updateData.phoneNumber = req.body.contact;
    }

    if ("phoneNumber" in updateData) {
      updateData.phoneNumber = normalizePhoneNumber(updateData.phoneNumber);
    }

    const updatedHospital =
      await Hospital.findByIdAndUpdate(
        id,
        {
          ...updateData,
          updatedAt: new Date()
        },
        {
          new: true,
          runValidators: true
        }
      );

    if (!updatedHospital) {
      return res.status(404).json({
        error: 'Hospital not found'
      });
    }

    res.json({
      message: 'Hospital updated',
      hospital: updatedHospital
    });
  } catch (error) {
    if (isHospitalPhoneConflict(error)) {
      return res.status(409).json({ error: "A hospital with this phone number already exists." });
    }
    if (error instanceof InvalidPhoneNumberError || error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    console.error(
      '[HOSPITAL] Error updating hospital:',
      error.message
    );

    res.status(500).json({
      error: error.message
    });
  }
};

// Delete hospital
const deleteHospital = async (req, res) => {
  try {
    const { id } = req.params;
    //console.log('[HOSPITAL] Deleting hospital:', id);

    const deleted = await Hospital.findByIdAndDelete(id);
    if (!deleted) {
      //console.log('[HOSPITAL] Delete failed: Hospital not found');
      return res.status(404).json({ error: 'Hospital not found' });
    }

    //console.log('[HOSPITAL] Hospital deleted:', id);
    res.json({ message: 'Hospital deleted', hospital: deleted });
  } catch (error) {
    console.error('[HOSPITAL] Error deleting hospital:', error.message);
    res.status(500).json({ error: error.message });
  }
};

export default {
  getAllHospitals,
  createHospital,
  updateHospital,
  deleteHospital
};
