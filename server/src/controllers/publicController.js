const Doctor = require('../models/Doctor');
const Speciality = require('../models/Speciality');
const Hospital = require('../models/Hospital');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.getPublicSpecialities = async (req, res, next) => {
  try {
    const specialities = await Speciality.find({ isActive: true }).sort({ name: 1 }).lean();
    return res.status(200).json(
      new ApiResponse(200, specialities, 'Specialities retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getPublicDoctors = async (req, res, next) => {
  try {
    // 1. Pagination Params
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50); // cap at 50

    const skip = (page - 1) * limit;

    // 2. Base Query
    const query = { isActive: true };

    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // 3. Search
    if (req.query.search) {
      query.$text = { $search: req.query.search };
      // Fallback or enhanced regex could be used, but since we created a text index on 
      // firstName, lastName, locality, city, $text is highly efficient.
      // However, to match speciality name too, we would need either a lookup or pass the resolved speciality ID.
      // Let's resolve Speciality first if search matches a speciality name exactly or partially.
      const safeSearch = escapeRegExp(req.query.search);
      const matchedSpecialities = await Speciality.find({ 
        name: { $regex: safeSearch, $options: 'i' },
        isActive: true 
      });
      
      if (matchedSpecialities.length > 0) {
        const specIds = matchedSpecialities.map(s => s._id);
        // If it matches speciality, we want docs matching text OR having this speciality
        query.$or = [
          { $text: { $search: req.query.search } },
          { specialities: { $in: specIds } }
        ];
        delete query.$text;
      }
    }

    // 4. Filters
    if (req.query.speciality) {
      const mongoose = require('mongoose');
      const specOrConditions = [
        { slug: req.query.speciality },
        { name: { $regex: new RegExp(`^${escapeRegExp(req.query.speciality)}$`, 'i') } }
      ];
      if (mongoose.Types.ObjectId.isValid(req.query.speciality)) {
        specOrConditions.push({ _id: req.query.speciality });
      }
      // Find speciality by slug, name, or ObjectId
      const spec = await Speciality.findOne({
        $or: specOrConditions,
        isActive: true
      });
      if (spec) {
        // If query already has $or (from search), we use $and
        if (query.$or) {
          query.$and = [{ specialities: spec._id }];
        } else {
          query.specialities = spec._id;
        }
      } else {
        // Requested a non-existent speciality, return empty
        return res.status(200).json(
          new ApiResponse(200, {
            doctors: [],
            currentPage: page,
            totalPages: 0,
            totalDoctors: 0,
            limit
          }, 'No doctors found')
        );
      }
    }

    if (req.query.city) {
      const safeCity = escapeRegExp(req.query.city);
      query['locations.city'] = { $regex: new RegExp(`^${safeCity}$`, 'i') };
    }

    if (req.query.gender) {
      query.gender = req.query.gender.toUpperCase();
    }

    if (req.query.minExperience) {
      const minExp = Number(req.query.minExperience);
      if (isNaN(minExp) || minExp < 0) {
        throw new ApiError(400, 'minExperience must be a valid positive number');
      }
      query.experience = { $gte: minExp };
    }

    if (req.query.maxFee) {
      const maxFee = Number(req.query.maxFee);
      if (isNaN(maxFee) || maxFee < 0) {
        throw new ApiError(400, 'maxFee must be a valid positive number');
      }
      query.consultationFee = { $lte: maxFee };
    }

    // 5. Sorting
    let sortObj = { createdAt: -1 }; // newest by default
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'experience_desc':
          sortObj = { experience: -1 };
          break;
        case 'experience_asc':
          sortObj = { experience: 1 };
          break;
        case 'fee_desc':
          sortObj = { consultationFee: -1 };
          break;
        case 'fee_asc':
          sortObj = { consultationFee: 1 };
          break;
        case 'newest':
        default:
          sortObj = { createdAt: -1 };
          break;
      }
    }

    // If using text search without sorting specified, sort by score
    if (query.$text && !req.query.sort) {
      sortObj = { score: { $meta: "textScore" } };
    }

    // 6. Execute Queries in Parallel
    const [totalDoctors, doctors] = await Promise.all([
      Doctor.countDocuments(query),
      Doctor.find(query)
        .select('-__v')
        .populate('specialities', 'name slug image')
        .sort(sortObj)
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);
    const totalPages = Math.ceil(totalDoctors / limit);

    return res.status(200).json(
      new ApiResponse(200, {
        doctors,
        currentPage: page,
        totalPages,
        totalDoctors,
        limit
      }, 'Doctors retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getPublicDoctorById = async (req, res, next) => {
  try {
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid doctor ID');
    }

    const doctor = await Doctor.findOne({ _id: req.params.id, isActive: true })
      .select('-__v')
      .populate('specialities', 'name slug image description');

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

exports.getPublicHospitals = async (req, res, next) => {
  try {
    // Pagination
    let page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) page = 1;
    
    let limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) limit = 10;
    limit = Math.min(limit, 50);

    const skip = (page - 1) * limit;

    const query = { isActive: true };
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // Search
    if (req.query.search) {
      query.$text = { $search: req.query.search };
      
      const safeSearch = escapeRegExp(req.query.search);
      const matchedSpecialities = await Speciality.find({ 
        name: { $regex: safeSearch, $options: 'i' },
        isActive: true 
      });
      
      if (matchedSpecialities.length > 0) {
        const specIds = matchedSpecialities.map(s => s._id);
        query.$or = [
          { $text: { $search: req.query.search } },
          { specialities: { $in: specIds } }
        ];
        delete query.$text;
      }
    }

    // Filters
    if (req.query.speciality) {
      const spec = await Speciality.findOne({
        $or: [{ slug: req.query.speciality }, { name: req.query.speciality }],
        isActive: true
      });
      if (spec) {
        if (query.$or) query.$and = [{ specialities: spec._id }];
        else query.specialities = spec._id;
      } else {
        return res.status(200).json(
          new ApiResponse(200, { hospitals: [], currentPage: page, totalPages: 0, totalHospitals: 0, limit }, 'No hospitals found')
        );
      }
    }

    if (req.query.city) {
      const safeCity = escapeRegExp(req.query.city);
      query.city = { $regex: new RegExp(`^${safeCity}$`, 'i') };
    }
    if (req.query.locality) {
      const safeLocality = escapeRegExp(req.query.locality);
      query.locality = { $regex: new RegExp(`^${safeLocality}$`, 'i') };
    }
    if (req.query.hospitalType) {
      query.hospitalType = req.query.hospitalType.toUpperCase();
    }
    if (req.query.emergencyAvailable === 'true') {
      query.emergencyAvailable = true;
    }
    if (req.query.is24x7 === 'true') {
      query.is24x7 = true;
    }

    // Sorting
    let sortObj = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'name_asc': sortObj = { name: 1 }; break;
        case 'name_desc': sortObj = { name: -1 }; break;
        case 'newest':
        default: sortObj = { createdAt: -1 }; break;
      }
    }
    if (query.$text && !req.query.sort) {
      sortObj = { score: { $meta: "textScore" } };
    }

    const [totalHospitals, hospitals] = await Promise.all([
      Hospital.countDocuments(query),
      Hospital.find(query)
        .select('-__v')
        .populate('specialities', 'name slug image')
        .sort(sortObj)
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);
    const totalPages = Math.ceil(totalHospitals / limit);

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

exports.getPublicHospitalById = async (req, res, next) => {
  try {
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new ApiError(400, 'Invalid hospital ID');
    }

    const hospital = await Hospital.findOne({ _id: req.params.id, isActive: true })
      .select('-__v')
      .populate('specialities', 'name slug image description')
      .lean(); // Using lean to easily attach doctors array below

    if (!hospital) {
      throw new ApiError(404, 'Hospital not found');
    }

    // Fetch associated active doctors
    const doctors = await Doctor.find({ 
      'locations.hospitalId': hospital._id, 
      isActive: true 
    })
    .select('-__v')
    .populate('specialities', 'name slug');

    hospital.doctors = doctors;

    return res.status(200).json(
      new ApiResponse(200, hospital, 'Hospital retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
