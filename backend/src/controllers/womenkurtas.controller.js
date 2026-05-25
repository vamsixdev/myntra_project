import db from '../../connections.js';

export const uploadWomenKurtas = async(req, res) => {
   try{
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

    const insertSql = "INSERT INTO women_kurtas (id, image_url, name, brand, price, color, sizes) VALUES (?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE image_url = VALUES(image_url), name = VALUES(name), brand = VALUES(brand), price = VALUES(price), color = VALUES(color), sizes = VALUES(sizes)";
    await db.promise().query(insertSql, [parseInt(id), imageUrl, name || null, brand || null, price || null, color || null, sizes || null]);

    return res.status(200).json({
      success: true,
      message: "Kurtas uploaded successfully",
      imagedata: imageData
    });
   } catch(e) {
    console.error(e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
   }
};

export const saveKurtaImages = async (req, res) => {
  try {
    const { kurta_id } = req.body;
    const files = req.files || [];

    if (!kurta_id) {
      return res.status(400).json({
        success: false,
        message: "kurta_id is required"
      });
    }

    const imageUrls = files.map(file => `/images/${file.originalname.toLowerCase().split(" ").join("-")}`);

    if (imageUrls.length > 0) {
      const checkSql = "SELECT image_url FROM women_kurta_images WHERE kurta_id = ? AND image_url IN (?)";
      const [existing] = await db.promise().query(checkSql, [kurta_id, imageUrls]);
      const existingUrls = existing.map(row => row.image_url);
      
      const newUrls = imageUrls.filter(url => !existingUrls.includes(url));
      
      if (newUrls.length > 0) {
        const insertSql = "INSERT INTO women_kurta_images (kurta_id, image_url) VALUES ?";
        const values = newUrls.map(url => [kurta_id, url]);
        await db.promise().query(insertSql, [values]);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Kurta images saved successfully"
    });
  } catch (e) {
    console.error('Error in saveKurtaImages:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getKurtasbycolor = async (req, res) => {
  try {
    const { color } = req.body;
    if (!color) {
      return res.status(400).json({
        success: false,
        message: "No color provided"
      });
    }
    const sql = "SELECT * FROM women_kurtas WHERE color = ?";
    const [result] = await db.promise().query(sql, [color]);
    
    if (result.length > 0) {
      const kurtaData = result.map(row => ({
        id: row.id,
        url: row.image_url,
        name: row.name,
        brand: row.brand,
        price: row.price,
        color: row.color,
        sizes: row.sizes ? row.sizes.split(',') : []
      }));
      return res.status(200).json({
        success: true,
        message: "Found kurtas with respective color",
        tshirtData: kurtaData 
      });
    }
    return res.status(404).json({
      success: false,
      message: "No kurtas found with this color"
    });
  } catch (e) {
    console.error('Error in getKurtasbycolor:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getKurtasbySize = async (req, res) => {
  try {
    const { sizes } = req.body;
    if (!sizes || !Array.isArray(sizes) || sizes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No sizes provided"
      });
    }
    const placeholders = sizes.map(() => 'FIND_IN_SET(?, sizes)').join(' OR ');
    const sql = `SELECT * FROM women_kurtas WHERE ${placeholders}`;
    const [result] = await db.promise().query(sql, sizes);
    
    if (result.length > 0) {
      const kurtaData = result.map(row => ({
        id: row.id,
        url: row.image_url,
        name: row.name,
        brand: row.brand,
        price: row.price,
        color: row.color,
        sizes: row.sizes ? row.sizes.split(',') : []
      }));
      return res.status(200).json({
        success: true,
        message: "Found kurtas with respective sizes",
        tshirtData: kurtaData
      });
    }
    return res.status(404).json({
      success: false,
      message: "No kurtas found with this size"
    });
  } catch (e) {
    console.error('Error in getKurtasbySize:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getKurtaImages = async (req, res) => {
  try {
    const { kurta_id } = req.params;
    const [imagesResult, kurtaResult] = await Promise.all([
      db.promise().query("SELECT image_url FROM women_kurta_images WHERE kurta_id = ?", [parseInt(kurta_id)]),
      db.promise().query("SELECT sizes FROM women_kurtas WHERE id = ?", [parseInt(kurta_id)])
    ]);
    
    const images = imagesResult[0];
    const kurta = kurtaResult[0][0];
    
    // sends full image url (so remove base to fetch image)
    
    return res.status(200).json({
      success: true,
      id: kurta_id,
      data: images.map(row => `${process.env.BACKEND_URL || 'http://localhost:5000'}${row.image_url}`),
      sizes: kurta ? kurta.sizes : null
    });
  } catch (e) {
    console.error('Error in getKurtaImages:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};