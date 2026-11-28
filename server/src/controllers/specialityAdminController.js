const Speciality = require('../models/Speciality');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const slugify = require('../utils/slugify');

exports.createSpeciality = async (req, res, next) => {
  try {
    const { name, description, image, isActive } = req.body;

    const slug = slugify(name);
    
    // Check for existing
    const existing = await Speciality.findOne({ $or: [{ name }, { slug }] });
    if (existing) {
      throw new ApiError(409, 'Speciality with this name or slug already exists');
    }

    const speciality = await Speciality.create({
      name,
      slug,
      description,
      image,
      isActive,
    });

    return res.status(201).json(
      new ApiResponse(201, speciality, 'Speciality created successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getAllSpecialities = async (req, res, next) => {
  try {
    const specialities = await Speciality.find().sort({ createdAt: -1 });
    return res.status(200).json(
      new ApiResponse(200, specialities, 'Specialities retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.getSpecialityById = async (req, res, next) => {
  try {
    const speciality = await Speciality.findById(req.params.id);
    if (!speciality) {
      throw new ApiError(404, 'Speciality not found');
    }
    return res.status(200).json(
      new ApiResponse(200, speciality, 'Speciality retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateSpeciality = async (req, res, next) => {
  try {
    const { name, description, image } = req.body;
    const specialityId = req.params.id;

    const speciality = await Speciality.findById(specialityId);
    if (!speciality) {
      throw new ApiError(404, 'Speciality not found');
    }

    let slug = speciality.slug;
    if (name && name !== speciality.name) {
      slug = slugify(name);
      const existing = await Speciality.findOne({ 
        $or: [{ name }, { slug }], 
        _id: { $ne: specialityId } 
      });
      if (existing) {
        throw new ApiError(409, 'Another speciality with this name or slug already exists');
      }
      speciality.name = name;
      speciality.slug = slug;
    }

    if (description !== undefined) speciality.description = description;
    if (image !== undefined) speciality.image = image;

    await speciality.save();

    return res.status(200).json(
      new ApiResponse(200, speciality, 'Speciality updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    const speciality = await Speciality.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!speciality) {
      throw new ApiError(404, 'Speciality not found');
    }

    return res.status(200).json(
      new ApiResponse(200, speciality, `Speciality ${isActive ? 'activated' : 'deactivated'} successfully`)
    );
  } catch (error) {
    next(error);
  }
};

exports.deleteSpeciality = async (req, res, next) => {
  try {
    const Doctor = require('../models/Doctor');
    
    // Check if any doctor is using this speciality
    const doctorsUsingSpeciality = await Doctor.findOne({ specialities: req.params.id });
    if (doctorsUsingSpeciality) {
      throw new ApiError(400, 'Cannot delete speciality as it is currently assigned to one or more doctors. Please deactivate it instead.');
    }

    const speciality = await Speciality.findByIdAndDelete(req.params.id);
    if (!speciality) {
      throw new ApiError(404, 'Speciality not found');
    }

    return res.status(200).json(
      new ApiResponse(200, null, 'Speciality deleted successfully')
    );
  } catch (error) {
    next(error);
  }
};
