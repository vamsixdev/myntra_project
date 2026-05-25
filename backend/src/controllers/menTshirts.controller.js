import db from '../../connections.js';

export const uploadMenTshirts = async (req, res) => {
  try {
    const file = req.files && req.files.length > 0 ? req.files[0] : req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded"
      });
    }

    const imageUrl = `/images/${file.originalname.toLowerCase().split(" ").join("-")}`;
    const { id, name, brand, price, color, sizes } = req.body;
    

    const imageData = {
      id: parseInt(id),
      url: `${process.env.BACKEND_URL || 'http://localhost:5000'}${imageUrl}`,
      name: name || file.originalname,
      brand: brand || null,
      price: price || null,
      color: color || null,
      sizes: sizes || null
    };

    const insertSql = "INSERT IGNORE INTO men_tshirts (id, image_url, name, brand, price, color, sizes) VALUES (?, ?, ?, ?, ?, ?, ?)";
    await db.promise().query(insertSql, [parseInt(id), imageUrl, name || null, brand || null, price || null, color || null, sizes || null]);

    return res.status(200).json({
      success: true,
      message: "T-shirt uploaded successfully",
      imageData
    });
  } catch (e) {
    console.error('Error in uploadMenTshirts:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getTshirtsbycolor = async (req, res) => {
  try {
    const { color } = req.body;
    if (!color) {
      return res.status(400).json({
        success: false,
        message: "No color provided"
      });
    }
    const sql = "SELECT * FROM men_tshirts WHERE color = ?";
    const [result] = await db.promise().query(sql, [color]);
    if (result.length > 0) {
      const tshirtData = result.map(row => ({
        id: row.id,
        url: row.image_url,
        name: row.name,
        brand: row.brand,
        price: row.price,
        color: row.color
      }));
      return res.status(200).json({
        success: true,
        message: "Found tshirts with respective color",
        tshirtData
      });
    }
    return res.status(404).json({
      success: false,
      message: "No tshirts found with this color"
    });
  } catch (e) {
    console.error('Error in getTshirtsbycolor:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getTshirtsbySize = async (req, res) => {
  try {
    const { sizes } = req.body;
    if (!sizes || !Array.isArray(sizes) || sizes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No sizes provided"
      });
    }
    const placeholders = sizes.map(() => 'FIND_IN_SET(?, sizes)').join(' OR ');
    const sql = `SELECT * FROM men_tshirts WHERE ${placeholders}`;
    const [result] = await db.promise().query(sql, sizes);
    if (result.length > 0) {
      const tshirtData = result.map(row => ({
        id: row.id,
        url: row.image_url,
        name: row.name,
        brand: row.brand,
        price: row.price,
        color: row.color,
        sizes: row.sizes
      }));
      return res.status(200).json({
        success: true,
        message: "Found tshirts with respective sizes",
        tshirtData
      });
    }
    return res.status(404).json({
      success: false,
      message: "No tshirts found with this size"
    });
  } catch (e) {
    console.error('Error in getTshirtsbySize:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
  
  