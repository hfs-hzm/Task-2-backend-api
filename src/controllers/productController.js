const store = require("../utils/store");
const {
  sendSuccess,
  sendCreated,
  sendNoContent,
  sendNotFound,
  sendBadRequest,
} = require("../utils/response");

// GET /api/v1/products
const getAllProducts = (req, res) => {
  const { category, minPrice, maxPrice, search } = req.query;
  let result = [...store.products];

  if (category) {
    result = result.filter((p) => p.category === category);
  }

  if (minPrice !== undefined) {
    result = result.filter((p) => p.price >= parseFloat(minPrice));
  }

  if (maxPrice !== undefined) {
    result = result.filter((p) => p.price <= parseFloat(maxPrice));
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(q));
  }

  sendSuccess(res, result, "Products fetched successfully", 200, {
    total: result.length,
  });
};

// GET /api/v1/products/:id
const getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = store.products.find((p) => p.id === id);

  if (!product) return sendNotFound(res, "Product");
  sendSuccess(res, product, "Product fetched successfully");
};

// POST /api/v1/products
const createProduct = (req, res) => {
  const { name, price, category, stock = 0 } = req.body;

  const newProduct = {
    id: store.getNextProductId(),
    name,
    price: parseFloat(price),
    category,
    stock: parseInt(stock),
    createdAt: new Date().toISOString(),
  };

  store.products.push(newProduct);
  sendCreated(res, newProduct, "Product created successfully");
};

// PUT /api/v1/products/:id
const updateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const index = store.products.findIndex((p) => p.id === id);

  if (index === -1) return sendNotFound(res, "Product");

  const { name, price, category, stock } = req.body;

  store.products[index] = {
    ...store.products[index],
    ...(name !== undefined && { name }),
    ...(price !== undefined && { price: parseFloat(price) }),
    ...(category !== undefined && { category }),
    ...(stock !== undefined && { stock: parseInt(stock) }),
    updatedAt: new Date().toISOString(),
  };

  sendSuccess(res, store.products[index], "Product updated successfully");
};

// DELETE /api/v1/products/:id
const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const index = store.products.findIndex((p) => p.id === id);

  if (index === -1) return sendNotFound(res, "Product");

  store.products.splice(index, 1);
  sendNoContent(res);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
