const AppointmentRequest = require('../models/AppointmentRequest');
const Doctor = require('../models/Doctor');
const Hospital = require('../models/Hospital');
const LabTest = require('../models/LabTest');
const Surgery = require('../models/Surgery');
const CareService = require('../models/CareService');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const mongoose = require('mongoose');

exports.createRequest = async (req, res, next) => {
  try {
    const data = req.body;
    data.userId = req.user._id;

    // Verify target entity exists and is active
    let targetEntity = null;
    switch (data.requestType) {
      case 'DOCTOR':
        targetEntity = await Doctor.findOne({ _id: data.doctorId, isActive: true });
        if (!targetEntity) throw new ApiError(404, 'Selected doctor is invalid or inactive');
        break;
      case 'HOSPITAL':
        targetEntity = await Hospital.findOne({ _id: data.hospitalId, isActive: true });
        if (!targetEntity) throw new ApiError(404, 'Selected hospital is invalid or inactive');
        break;
      case 'LAB_TEST':
        targetEntity = await LabTest.findOne({ _id: data.labTestId, isActive: true });
        if (!targetEntity) throw new ApiError(404, 'Selected lab test is invalid or inactive');
        break;
      case 'SURGERY':
        targetEntity = await Surgery.findOne({ _id: data.surgeryId, isActive: true });
        if (!targetEntity) throw new ApiError(404, 'Selected surgery is invalid or inactive');
        break;
      case 'CARE_SERVICE':
        targetEntity = await CareService.findOne({ _id: data.careServiceId, isActive: true });
        if (!targetEntity) throw new ApiError(404, 'Selected care service is invalid or inactive');
        break;
      default:
        throw new ApiError(400, 'Invalid requestType');
    }

    // Force default status
    data.status = 'PENDING';

    const appointmentReq = await AppointmentRequest.create(data);

    return res.status(201).json(
      new ApiResponse(201, { requestId: appointmentReq._id, status: appointmentReq.status }, 'Appointment request created successfully. Our team will contact you soon.')
    );
  } catch (error) {
    next(error);
  }
};

exports.getMyRequests = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = { userId: req.user._id };

    if (req.query.status) {
      query.status = req.query.status.toUpperCase();
    }

    const totalRequests = await AppointmentRequest.countDocuments(query);
    const totalPages = Math.ceil(totalRequests / limit);

    const requests = await AppointmentRequest.find(query)
      .populate({
        path: 'doctorId',
        select: 'firstName lastName specialities profileImage consultationFee',
        populate: { path: 'specialities', select: 'name' }
      })
      .populate('hospitalId', 'name logo city state')
      .populate('labTestId', 'name category price')
      .populate('surgeryId', 'name category estimatedCostMin estimatedCostMax')
      .populate('careServiceId', 'name category price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        requests,
        currentPage: page,
        totalPages,
        totalRequests,
        limit
      }, 'Requests retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getRequestById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid request ID');
    }

    const request = await AppointmentRequest.findOne({ _id: req.params.id, userId: req.user._id })
      .populate({
        path: 'doctorId',
        select: 'firstName lastName specialities locations profileImage consultationFee',
        populate: { path: 'specialities', select: 'name' }
      })
      .populate('hospitalId', 'name logo city state address locality')
      .populate('labTestId', 'name category price')
      .populate('surgeryId', 'name category estimatedCostMin estimatedCostMax')
      .populate('careServiceId', 'name category price');

    if (!request) {
      throw new ApiError(404, 'Appointment request not found');
    }

    return res.status(200).json(
      new ApiResponse(200, request, 'Request retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.cancelRequest = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid request ID');
    }

    const request = await AppointmentRequest.findOne({ _id: req.params.id, userId: req.user._id });
    
    if (!request) {
      throw new ApiError(404, 'Appointment request not found');
    }

    if (!['PENDING', 'CONTACTED'].includes(request.status)) {
      throw new ApiError(400, `Cannot cancel request because it is currently ${request.status}`);
    }

    request.status = 'CANCELLED';
    request.resolvedAt = new Date();
    await request.save();

    return res.status(200).json(
      new ApiResponse(200, null, 'Appointment request cancelled successfully')
    );
  } catch (error) {
    next(error);
  }
};
