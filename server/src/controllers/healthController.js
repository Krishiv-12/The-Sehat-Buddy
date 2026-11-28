const ApiResponse = require('../utils/ApiResponse');

const checkHealth = (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, null, "Sehat Buddy API is running")
  );
};

const getRoot = (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, {
      name: "Sehat Buddy API",
      version: "1.0.0",
      description: "Backend for Sehat Buddy healthcare discovery platform"
    }, "Welcome to Sehat Buddy API")
  );
};

module.exports = {
  checkHealth,
  getRoot
};
