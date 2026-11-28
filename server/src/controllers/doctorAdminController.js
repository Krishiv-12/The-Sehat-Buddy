const Doctor = require('../models/Doctor');
const Speciality = require('../models/Speciality');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.createDoctor = async (req, res, next) => {
  try {
    const doctorData = req.body;

    // Validate specialities exist
    if (doctorData.specialities && doctorData.specialities.length > 0) {
      const validSpecialities = await Speciality.countDocuments({
        _id: { $in: doctorData.specialities },
      });
      if (validSpecialities !== doctorData.specialities.length) {
        throw new ApiError(400, 'One or more provided specialities are invalid');
      }
    }

    // Check duplicate registration number if provided
    if (doctorData.registrationNumber) {
      const existing = await Doctor.findOne({ registrationNumber: doctorData.registrationNumber });
      if (existing) {
        throw new ApiError(409, 'Doctor with this registration number already exists');
      }
    }

    const doctor = await Doctor.create(doctorData);

    return res.status(201).json(
      new ApiResponse(201, doctor, 'Doctor created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find()
      .populate('specialities', 'name slug')
      .sort({ createdAt: -1 });

    return res.status(200).json(
      new ApiResponse(200, doctors, 'Doctors retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getDoctorById = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate('specialities', 'name slug');
      
    if (!doctor) {
      throw new ApiError(404, 'Doctor not found');
    }
    return res.status(200).json(
      new ApiResponse(200, doctor, 'Doctor retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateDoctor = async (req, res, next) => {
  try {
    const doctorData = req.body;
    const doctorId = req.params.id;

    if (doctorData.specialities && doctorData.specialities.length > 0) {
      const validSpecialities = await Speciality.countDocuments({
        _id: { $in: doctorData.specialities },
      });
      if (validSpecialities !== doctorData.specialities.length) {
        throw new ApiError(400, 'One or more provided specialities are invalid');
      }
    }

    if (doctorData.registrationNumber) {
      const existing = await Doctor.findOne({ 
        registrationNumber: doctorData.registrationNumber,
        _id: { $ne: doctorId }
      });
      if (existing) {
        throw new ApiError(409, 'Another doctor with this registration number already exists');
      }
    }

    const doctor = await Doctor.findByIdAndUpdate(
      doctorId,
      { $set: doctorData },
      { new: true, runValidators: true }
    ).populate('specialities', 'name slug');

    if (!doctor) {
      throw new ApiError(404, 'Doctor not found');
    }

    return res.status(200).json(
      new ApiResponse(200, doctor, 'Doctor updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      throw new ApiError(404, 'Doctor not found');
    }

    return res.status(200).json(
      new ApiResponse(200, doctor, `Doctor ${isActive ? 'activated' : 'deactivated'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      throw new ApiError(404, 'Doctor not found');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'Doctor deleted successfully')
    );
  } catch (error) {
    next(error);
  }
};
