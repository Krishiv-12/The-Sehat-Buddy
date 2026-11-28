const HealthContent = require('../models/HealthContent');
const Speciality = require('../models/Speciality');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getPublicHealthContent = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = { isActive: true, status: 'PUBLISHED' };
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    if (req.query.search) {
      const safeSearch = escapeRegExp(req.query.search);
      query.$or = [
        { title: { $regex: safeSearch, $options: 'i' } },
        { excerpt: { $regex: safeSearch, $options: 'i' } },
        { tags: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    if (req.query.category) {
      const safeCategory = escapeRegExp(req.query.category);
      query.category = { $regex: new RegExp(`^${safeCategory}$`, 'i') };
    }

    if (req.query.tag) {
      const safeTag = escapeRegExp(req.query.tag);
      query.tags = { $regex: new RegExp(`^${safeTag}$`, 'i') };
    }

    if (req.query.featured === 'true') {
      query.isFeatured = true;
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
          new ApiResponse(200, { content: [], currentPage: page, totalPages: 0, totalContent: 0, limit }, 'No content found')
        );
      }
    }

    let sortObj = { publishedAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'title_asc': sortObj = { title: 1 }; break;
        case 'title_desc': sortObj = { title: -1 }; break;
        case 'oldest': sortObj = { publishedAt: 1 }; break;
        case 'newest':
        default: sortObj = { publishedAt: -1 }; break;
      }
    }

    const totalContent = await HealthContent.countDocuments(query);
    const totalPages = Math.ceil(totalContent / limit);

    const content = await HealthContent.find(query)
      .select('-__v')
      .populate('speciality', 'name slug image')
      .populate('author', 'name profileImage') // Safely excluding sensitive fields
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

exports.getPublicHealthContentBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug;

    const content = await HealthContent.findOne({ slug, isActive: true, status: 'PUBLISHED' })
      .select('-__v')
      .populate('speciality', 'name slug image description')
      .populate('author', 'name profileImage')
      .lean();

    if (!content) {
      throw new ApiError(404, 'Article not found');
    }

    // Fetch related articles (same category or speciality, limit 3)
    const relatedQuery = {
      _id: { $ne: content._id },
      isActive: true,
      status: 'PUBLISHED',
      $or: [
        { category: content.category }
      ]
    };
    if (content.speciality) {
      relatedQuery.$or.push({ speciality: content.speciality._id });
    }

    const relatedArticles = await HealthContent.find(relatedQuery)
      .select('title slug excerpt featuredImage category publishedAt')
      .limit(3)
      .lean();

    content.relatedArticles = relatedArticles;

    return res.status(200).json(
      new ApiResponse(200, content, 'Health content retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
