const Surgery = require('../models/Surgery');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getPublicSurgeries = async (req, res, next) => {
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
        { category: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    if (req.query.category) {
      const safeCategory = escapeRegExp(req.query.category);
      query.category = { $regex: new RegExp(`^${safeCategory}$`, 'i') };
    }

    if (req.query.isPopular === 'true') {
      query.isPopular = true;
    }

    if (req.query.minCost !== undefined) {
      const minCost = Number(req.query.minCost);
      if (isNaN(minCost) || minCost < 0) {
        throw new ApiError(400, 'minCost must be a valid positive number');
      }
      query.estimatedCostMin = { ...query.estimatedCostMin, $gte: minCost };
    }

    if (req.query.maxCost !== undefined) {
      const maxCost = Number(req.query.maxCost);
      if (isNaN(maxCost) || maxCost < 0) {
        throw new ApiError(400, 'maxCost must be a valid positive number');
      }
      query.estimatedCostMax = { ...query.estimatedCostMax, $lte: maxCost };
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
          new ApiResponse(200, { surgeries: [], currentPage: page, totalPages: 0, totalSurgeries: 0, limit }, 'No surgeries found')
        );
      }
    }

    let sortObj = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'name_asc': sortObj = { name: 1 }; break;
        case 'name_desc': sortObj = { name: -1 }; break;
        case 'cost_asc': sortObj = { estimatedCostMin: 1 }; break;
        case 'cost_desc': sortObj = { estimatedCostMax: -1 }; break;
        case 'newest':
        default: sortObj = { createdAt: -1 }; break;
      }
    }

    const totalSurgeries = await Surgery.countDocuments(query);
    const totalPages = Math.ceil(totalSurgeries / limit);

    const surgeries = await Surgery.find(query)
      .select('-__v')
      .populate('speciality', 'name slug image')
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        surgeries,
        currentPage: page,
        totalPages,
        totalSurgeries,
        limit
      }, 'Surgeries retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getPublicSurgeryById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid surgery ID');
    }

    const surgery = await Surgery.findOne({ _id: req.params.id, isActive: true })
      .select('-__v')
      .populate('speciality', 'name slug image description');

    if (!surgery) {
      throw new ApiError(404, 'Surgery not found');
    }

    return res.status(200).json(
      new ApiResponse(200, surgery, 'Surgery retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
