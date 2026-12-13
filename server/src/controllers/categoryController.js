const Category = require('../models/Category');

const createSlug = (text = '') =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch categories',
    });
  }
};

// @desc    Create a new category (Admin only)
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = async (req, res) => {
  try {
    const { name, description, brands, series } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required',
      });
    }

    const cleanName = name.trim();
    const slug = createSlug(cleanName);

    const existing = await Category.findOne({
      $or: [
        { name: new RegExp(`^${cleanName}$`, 'i') },
        ...(slug ? [{ slug }] : []),
      ],
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Category already exists',
      });
    }

    const payload = {
      name: cleanName,
      slug,
      description: (description || '').trim(),
    };

    if (Array.isArray(brands)) payload.brands = brands;
    if (Array.isArray(series)) payload.series = series;

    const category = await Category.create(payload);

    return res.status(201).json({
      success: true,
      category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to create category',
    });
  }
};

module.exports = {
  getCategories,
  createCategory,
};