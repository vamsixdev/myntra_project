import db from '../../connections.js';

export const saveTshirtImages = async (req, res) => {
  try {
    const { tshirt_id } = req.body;
    const files = req.files || [];

    if (!tshirt_id) {
      return res.status(400).json({
        success: false,
        message: "tshirt_id is required"
      });
    }

    const imageUrls = files.map(file => `/images/${file.originalname.toLowerCase().split(" ").join("-")}`);

    if (imageUrls.length > 0) {
      const checkSql = "SELECT image_url FROM men_tshirt_images WHERE tshirt_id = ? AND image_url IN (?)";
      const [existing] = await db.promise().query(checkSql, [tshirt_id, imageUrls]);
      const existingUrls = existing.map(row => row.image_url);
      
      const newUrls = imageUrls.filter(url => !existingUrls.includes(url));
      
      if (newUrls.length > 0) {
        const insertSql = "INSERT INTO men_tshirt_images (tshirt_id, image_url) VALUES ?";
        const values = newUrls.map(url => [tshirt_id, url]);
        await db.promise().query(insertSql, [values]);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Images saved successfully"
    });
  } catch (e) {
    console.error('Error in saveTshirtImages:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getTshirtImages = async (req, res) => {
  try {
    const { tshirt_id } = req.params;
    const [imagesResult, tshirtResult] = await Promise.all([
      db.promise().query("SELECT image_url FROM men_tshirt_images WHERE tshirt_id = ?", [parseInt(tshirt_id)]),
      db.promise().query("SELECT sizes FROM men_tshirts WHERE id = ?", [parseInt(tshirt_id)])
    ]);
    
    const images = imagesResult[0];
    const tshirt = tshirtResult[0][0];
    
    return res.status(200).json({
      success: true,
      id: tshirt_id,
      data: images.map(row => `${process.env.BACKEND_URL || 'http://localhost:5000'}${row.image_url}`),
      sizes: tshirt ? tshirt.sizes : null
    });
  } catch (e) {
    console.error('Error in getTshirtImages:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
/*
export const getcartimgbyID = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = "SELECT * FROM men_tshirts WHERE id = ?";
    const [result] = await db.promise().query(sql, [parseInt(id)]);

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found"
      });
    }

    const item = result[0];
    return res.status(200).json({
      success: true,
      data: {
        img: `${process.env.BACKEND_URL || 'http://localhost:5000'}${item.image_url}`,
        brand: item.brand,
        name: item.name,
        price: item.price
      }
    });
  } catch (e) {
    console.error('Error in getcartimgbyID:', e);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
*/