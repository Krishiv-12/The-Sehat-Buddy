const CareService = require('../models/CareService');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const slugify = require('../utils/slugify');

exports.createCareService = async (req, res, next) => {
  try {
    const data = req.body;
    
    data.slug = slugify(data.name);

    if (data.speciality) {
      const specExists = await Speciality.findById(data.speciality);
      if (!specExists) {
        throw new ApiError(400, 'Provided speciality is invalid or does not exist');
      }
    }

    const careService = await CareService.create(data);

    return res.status(201).json(
      new ApiResponse(201, careService, 'Care service created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllCareServices = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = {};
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    if (req.query.search) {
      const safeSearch = escapeRegExp(req.query.search);
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { shortDescription: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } },
        { serviceType: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    if (req.query.category) {
      const safeCategory = escapeRegExp(req.query.category);
      query.category = { $regex: new RegExp(`^${safeCategory}$`, 'i') };
    }

    if (req.query.serviceType) {
      const safeType = escapeRegExp(req.query.serviceType);
      query.serviceType = { $regex: new RegExp(`^${safeType}$`, 'i') };
    }

    if (req.query.city) {
      const safeCity = escapeRegExp(req.query.city);
      query['availableLocations.city'] = { $regex: new RegExp(`^${safeCity}$`, 'i') };
    }

    if (req.query.speciality) {
      if (mongoose.Types.ObjectId.isValid(req.query.speciality)) {
        query.speciality = req.query.speciality;
      }
    }

    if (req.query.isActive !== undefined) {
      query.isActive = req.query.isActive === 'true';
    }

    if (req.query.isFeatured !== undefined) {
      query.isFeatured = req.query.isFeatured === 'true';
    }

    if (req.query.isPopular !== undefined) {
      query.isPopular = req.query.isPopular === 'true';
    }

    let sortObj = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'name_asc': sortObj = { name: 1 }; break;
        case 'name_desc': sortObj = { name: -1 }; break;
        case 'price_asc': sortObj = { estimatedStartingPrice: 1 }; break;
        case 'price_desc': sortObj = { estimatedStartingPrice: -1 }; break;
        case 'oldest': sortObj = { createdAt: 1 }; break;
        case 'newest':
        default: sortObj = { createdAt: -1 }; break;
      }
    }

    const totalServices = await CareService.countDocuments(query);
    const totalPages = Math.ceil(totalServices / limit);

    const services = await CareService.find(query)
      .populate('speciality', 'name slug')
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        services,
        currentPage: page,
        totalPages,
        totalServices,
        limit
      }, 'Care services retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getCareServiceById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid care service ID');
    }

    const careService = await CareService.findById(req.params.id)
      .populate('speciality', 'name slug');

    if (!careService) {
      throw new ApiError(404, 'Care service not found');
    }

    return res.status(200).json(
      new ApiResponse(200, careService, 'Care service retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateCareService = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid care service ID');
    }

    const data = req.body;
    
    if (data.name) {
      data.slug = slugify(data.name);
    }

    if (data.speciality) {
      const specExists = await Speciality.findById(data.speciality);
      if (!specExists) {
        throw new ApiError(400, 'Provided speciality is invalid or does not exist');
      }
    } else if (data.speciality === null) {
        data.$unset = { speciality: "" };
        delete data.speciality;
    }

    const updatedCareService = await CareService.findByIdAndUpdate(
      req.params.id,
      data.$unset ? { $set: data, $unset: data.$unset } : { $set: data },
      { new: true, runValidators: true }
    ).populate('speciality', 'name slug');

    if (!updatedCareService) {
        throw new ApiError(404, 'Care service not found');
    }

    return res.status(200).json(
      new ApiResponse(200, updatedCareService, 'Care service updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid care service ID');
    }

    const { isActive } = req.body;
    const careService = await CareService.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!careService) {
      throw new ApiError(404, 'Care service not found');
    }

    return res.status(200).json(
      new ApiResponse(200, careService, `Care service ${isActive ? 'activated' : 'deactivated'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.updateFeatured = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid care service ID');
    }

    const { isFeatured } = req.body;
    const careService = await CareService.findByIdAndUpdate(
      req.params.id,
      { isFeatured },
      { new: true, runValidators: true }
    );

    if (!careService) {
      throw new ApiError(404, 'Care service not found');
    }

    return res.status(200).json(
      new ApiResponse(200, careService, `Care service ${isFeatured ? 'marked as featured' : 'unfeatured'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.updatePopular = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid care service ID');
    }

    const { isPopular } = req.body;
    const careService = await CareService.findByIdAndUpdate(
      req.params.id,
      { isPopular },
      { new: true, runValidators: true }
    );

    if (!careService) {
      throw new ApiError(404, 'Care service not found');
    }

    return res.status(200).json(
      new ApiResponse(200, careService, `Care service ${isPopular ? 'marked as popular' : 'unpopular'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteCareService = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid care service ID');
    }

    const careService = await CareService.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!careService) {
      throw new ApiError(404, 'Care service not found');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'Care service deactivated successfully')
    );
  } catch (error) {
    next(error);
  }
};
