const AppointmentRequest = require('../models/AppointmentRequest');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getAllRequests = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = {};

    if (req.query.status) {
      query.status = req.query.status.toUpperCase();
    }
    
    if (req.query.requestType) {
      query.requestType = req.query.requestType.toUpperCase();
    }

    let sortObj = { createdAt: -1 }; // newest by default
    if (req.query.sort === 'oldest') {
      sortObj = { createdAt: 1 };
    }

    const totalRequests = await AppointmentRequest.countDocuments(query);
    const totalPages = Math.ceil(totalRequests / limit);

    const requests = await AppointmentRequest.find(query)
      .populate('userId', 'name email mobile')
      .populate('doctorId', 'name speciality')
      .populate('hospitalId', 'name')
      .populate('labTestId', 'name')
      .populate('surgeryId', 'name')
      .populate('careServiceId', 'name')
      .sort(sortObj)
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

    const request = await AppointmentRequest.findById(req.params.id)
      .populate('userId', 'name email mobile role')
      .populate('doctorId', 'name speciality location')
      .populate('hospitalId', 'name city state')
      .populate('labTestId', 'name category')
      .populate('surgeryId', 'name category')
      .populate('careServiceId', 'name category');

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

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid request ID');
    }

    const { status } = req.body;
    
    const request = await AppointmentRequest.findById(req.params.id);
    if (!request) {
      throw new ApiError(404, 'Appointment request not found');
    }

    // Protect logical progression and final states
    if (['CANCELLED', 'COMPLETED'].includes(request.status)) {
        throw new ApiError(400, `Cannot update status of a ${request.status} request`);
    }

    request.status = status;
    
    if (status === 'CONTACTED' && !request.contactedAt) {
        request.contactedAt = new Date();
    } else if (['CONFIRMED', 'CANCELLED', 'COMPLETED'].includes(status)) {
        request.resolvedAt = new Date();
    }

    await request.save();

    return res.status(200).json(
      new ApiResponse(200, request, `Request status updated to ${status}`)
    );
  } catch (error) {
    next(error);
  }
};

exports.updateNotes = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid request ID');
    }

    const { adminNotes } = req.body;
    
    const request = await AppointmentRequest.findByIdAndUpdate(
      req.params.id,
      { adminNotes },
      { new: true, runValidators: true }
    );

    if (!request) {
      throw new ApiError(404, 'Appointment request not found');
    }

    return res.status(200).json(
      new ApiResponse(200, request, 'Admin notes updated successfully')
    );
  } catch (error) {
    next(error);
  }
};
