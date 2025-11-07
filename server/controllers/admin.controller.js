const adminService = require('../services/admin.service');

const getListings = async (req, res, next) => {
  try {
    const listings = await adminService.getListings();
    res.status(200).json(listings);
  } catch (error) {
    next(error);
  }
};

const validateListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    await adminService.validateListing(id);
    res.status(200).json({ message: 'Listing validated successfully.' });
  } catch (error) {
    next(error);
  }
};

const rejectListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    await adminService.rejectListing(id);
    res.status(200).json({ message: 'Listing rejected successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getListings,
  validateListing,
  rejectListing,
};
