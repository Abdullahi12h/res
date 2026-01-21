const MenuItem = require('../models/MenuItem');

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
const getMenuItems = async (req, res) => {
    try {
        const menuItems = await MenuItem.find({});
        res.json(menuItems);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a menu item
// @route   POST /api/menu
// @access  Private/Admin
const createMenuItem = async (req, res) => {
    const { name, description, price, category, imageUrl, isAvailable, sizes, toppings } = req.body;

    const menuItem = new MenuItem({
        name,
        description,
        price,
        category,
        imageUrl,
        isAvailable,
        sizes: sizes || [],
        toppings: toppings || []
    });

    const createdMenuItem = await menuItem.save();
    res.status(201).json(createdMenuItem);
};

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
const updateMenuItem = async (req, res) => {
    const { name, description, price, category, imageUrl, isAvailable, sizes, toppings } = req.body;

    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
        menuItem.name = name;
        menuItem.description = description;
        menuItem.price = price;
        menuItem.category = category;
        menuItem.imageUrl = imageUrl;
        menuItem.isAvailable = isAvailable;
        menuItem.sizes = sizes || menuItem.sizes;
        menuItem.toppings = toppings || menuItem.toppings;

        const updatedMenuItem = await menuItem.save();
        res.json(updatedMenuItem);
    } else {
        res.status(404).json({ message: 'Menu item not found' });
    }
};

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
const deleteMenuItem = async (req, res) => {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
        await menuItem.deleteOne();
        res.json({ message: 'Menu item removed' });
    } else {
        res.status(404).json({ message: 'Menu item not found' });
    }
};

module.exports = { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem };
