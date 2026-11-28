const Hospital = require('../models/Hospital');
const Doctor = require('../models/Doctor');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const slugify = require('../utils/slugify');

exports.createHospital = async (req, res, next) => {
  try {
    const data = req.body;
    
    data.slug = slugify(data.name);

    if (data.specialities && data.specialities.length > 0) {
      const validSpecialities = await Speciality.countDocuments({
        _id: { $in: data.specialities },
      });
      if (validSpecialities !== data.specialities.length) {
        throw new ApiError(400, 'One or more provided specialities are invalid');
      }
    }

    const hospital = await Hospital.create(data);

    return res.status(201).json(
      new ApiResponse(201, hospital, 'Hospital created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllHospitals = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const totalHospitals = await Hospital.countDocuments();
    const totalPages = Math.ceil(totalHospitals / limit);

    const hospitals = await Hospital.find()
      .populate('specialities', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        hospitals,
        currentPage: page,
        totalPages,
        totalHospitals,
        limit
      }, 'Hospitals retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getHospitalById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }

    const hospital = await Hospital.findById(req.params.id)
      .populate('specialities', 'name slug');

    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    return res.status(200).json(
      new ApiResponse(200, hospital, 'Hospital retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateHospital = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }

    const data = req.body;
    
    if (data.name) {
      data.slug = slugify(data.name);
    }

    if (data.specialities && data.specialities.length > 0) {
      const validSpecialities = await Speciality.countDocuments({
        _id: { $in: data.specialities },
      });
      if (validSpecialities !== data.specialities.length) {
        throw new ApiError(400, 'One or more provided specialities are invalid');
      }
    }

    const hospital = await Hospital.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new: true, runValidators: true }
    ).populate('specialities', 'name slug');

    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    return res.status(200).json(
      new ApiResponse(200, hospital, 'Hospital updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }

    const { isActive } = req.body;
    const hospital = await Hospital.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    return res.status(200).json(
      new ApiResponse(200, hospital, `Hospital ${isActive ? 'activated' : 'deactivated'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteHospital = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }

    const hospital = await Hospital.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    // Notice: We intentionally do NOT pull doctor locations here.
    // Soft-deleting the hospital allows historical associations to be preserved if needed,
    // and avoids accidental data loss in doctor profiles.

    return res.status(200).json(
      new ApiResponse(200, null, 'Hospital deactivated successfully')
    );
  } catch (error) {
    next(error);
  }
};

// DOCTOR-HOSPITAL MANAGEMENT
exports.addDoctorToHospital = async (req, res, next) => {
  try {
    const hospitalId = req.params.hospitalId;
    const { doctorId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(hospitalId)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      throw new ApiError(400, 'Invalid doctor ID');
    }

    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      throw new ApiError(404, 'Doctor not found');
    }

    // Check if already associated
    const alreadyAssociated = doctor.locations.some(
      (loc) => loc.hospitalId && loc.hospitalId.toString() === hospitalId
    );
    if (alreadyAssociated) {
      throw new ApiError(409, 'Doctor is already associated with this hospital');
    }

    // Mirror hospital location info into doctor's location array
    doctor.locations.push({
      hospitalId: hospital._id,
      address: hospital.address,
      locality: hospital.locality,
      city: hospital.city,
      state: hospital.state,
      pincode: hospital.pincode,
    });

    await doctor.save();

    return res.status(200).json(
      new ApiResponse(200, null, 'Doctor successfully associated with the hospital')
    );
  } catch (error) {
    next(error);
  }
};

exports.removeDoctorFromHospital = async (req, res, next) => {
  try {
    const { hospitalId, doctorId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(hospitalId)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      throw new ApiError(400, 'Invalid doctor ID');
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      throw new ApiError(404, 'Doctor not found');
    }

    const initialLength = doctor.locations.length;
    doctor.locations = doctor.locations.filter(
      (loc) => !loc.hospitalId || loc.hospitalId.toString() !== hospitalId
    );

    if (doctor.locations.length === initialLength) {
      throw new ApiError(404, 'Doctor is not associated with this hospital');
    }

    await doctor.save();

    return res.status(200).json(
      new ApiResponse(200, null, 'Doctor successfully removed from the hospital')
    );
  } catch (error) {
    next(error);
  }
};

exports.getHospitalDoctors = async (req, res, next) => {
  try {
    const hospitalId = req.params.hospitalId;

    if (!mongoose.Types.ObjectId.isValid(hospitalId)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }

    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    const doctors = await Doctor.find({ 'locations.hospitalId': hospitalId })
      .populate('specialities', 'name slug');

    return res.status(200).json(
      new ApiResponse(200, doctors, 'Hospital doctors retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
