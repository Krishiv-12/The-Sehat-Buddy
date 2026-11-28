const CareService = require('../models/CareService');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getPublicCareServices = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = { isActive: true };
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

    if (req.query.featured === 'true') {
      query.isFeatured = true;
    }

    if (req.query.popular === 'true') {
      query.isPopular = true;
    }

    if (req.query.speciality) {
      const spec = await Speciality.findOne({
        $or: [{ slug: req.query.speciality }, { name: req.query.speciality }],
        isActive: true
      });
      if (spec) {
        query.speciality = spec._id;
      } else {
        return res.status(200).json(
          new ApiResponse(200, { services: [], currentPage: page, totalPages: 0, totalServices: 0, limit }, 'No services found')
        );
      }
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

    // Provide a lightweight response by excluding the heavy description
    const services = await CareService.find(query)
      .select('-__v -description')
      .populate('speciality', 'name slug image')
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

exports.getPublicCareServiceBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug;

    // Provide full details for the specific service
    const careService = await CareService.findOne({ slug, isActive: true })
      .select('-__v')
      .populate('speciality', 'name slug image description');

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
