const HealthContent = require('../models/HealthContent');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const slugify = require('../utils/slugify');

exports.createHealthContent = async (req, res, next) => {
  try {
    const data = req.body;
    
    data.slug = slugify(data.title);
    data.author = req.user._id;

    if (data.speciality) {
      const specExists = await Speciality.findById(data.speciality);
      if (!specExists) {
        throw new ApiError(400, 'Provided speciality is invalid or does not exist');
      }
    }

    if (data.status === 'PUBLISHED') {
      data.publishedAt = new Date();
    }

    const healthContent = await HealthContent.create(data);

    return res.status(201).json(
      new ApiResponse(201, healthContent, 'Health content created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllHealthContent = async (req, res, next) => {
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
        { title: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    if (req.query.category) {
      const safeCategory = escapeRegExp(req.query.category);
      query.category = { $regex: new RegExp(`^${safeCategory}$`, 'i') };
    }

    if (req.query.status) {
      query.status = req.query.status.toUpperCase();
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

    let sortObj = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'title_asc': sortObj = { title: 1 }; break;
        case 'title_desc': sortObj = { title: -1 }; break;
        case 'oldest': sortObj = { createdAt: 1 }; break;
        case 'published_newest': sortObj = { publishedAt: -1 }; break;
        case 'newest':
        default: sortObj = { createdAt: -1 }; break;
      }
    }

    const totalContent = await HealthContent.countDocuments(query);
    const totalPages = Math.ceil(totalContent / limit);

    const content = await HealthContent.find(query)
      .populate('speciality', 'name slug')
      .populate('author', 'name email role profileImage')
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, {
        content,
        currentPage: page,
        totalPages,
        totalContent,
        limit
      }, 'Health content retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getHealthContentById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid health content ID');
    }

    const content = await HealthContent.findById(req.params.id)
      .populate('speciality', 'name slug')
      .populate('author', 'name email role profileImage');

    if (!content) {
      throw new ApiError(404, 'Health content not found');
    }

    return res.status(200).json(
      new ApiResponse(200, content, 'Health content retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateHealthContent = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid health content ID');
    }

    const data = req.body;
    
    if (data.title) {
      data.slug = slugify(data.title);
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

    const content = await HealthContent.findById(req.params.id);
    if (!content) {
        throw new ApiError(404, 'Health content not found');
    }

    // Handle status changes explicitly through the update payload if provided here
    if (data.status === 'PUBLISHED' && content.status !== 'PUBLISHED') {
        data.publishedAt = new Date();
    } else if (data.status === 'DRAFT' && content.status !== 'DRAFT') {
        // We keep publishedAt historically as per standard practice, but update status
    }

    const updatedContent = await HealthContent.findByIdAndUpdate(
      req.params.id,
      data.$unset ? { $set: data, $unset: data.$unset } : { $set: data },
      { new: true, runValidators: true }
    ).populate('speciality', 'name slug').populate('author', 'name profileImage');

    return res.status(200).json(
      new ApiResponse(200, updatedContent, 'Health content updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid health content ID');
    }

    const { status } = req.body;
    const content = await HealthContent.findById(req.params.id);
    if (!content) {
      throw new ApiError(404, 'Health content not found');
    }

    content.status = status;
    if (status === 'PUBLISHED' && content.status !== 'PUBLISHED') {
      content.publishedAt = new Date();
    }
    
    await content.save();

    return res.status(200).json(
      new ApiResponse(200, content, `Health content status updated to ${status}`)
    );
  } catch (error) {
    next(error);
  }
};

exports.updateFeatured = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid health content ID');
    }

    const { isFeatured } = req.body;
    const content = await HealthContent.findByIdAndUpdate(
      req.params.id,
      { isFeatured },
      { new: true, runValidators: true }
    );

    if (!content) {
      throw new ApiError(404, 'Health content not found');
    }

    return res.status(200).json(
      new ApiResponse(200, content, `Health content ${isFeatured ? 'marked as featured' : 'unfeatured'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteHealthContent = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid health content ID');
    }

    const content = await HealthContent.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!content) {
      throw new ApiError(404, 'Health content not found');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'Health content deactivated successfully')
    );
  } catch (error) {
    next(error);
  }
};
