import db from '../../connections.js';

const queryPromise = (sql, params) => {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
  });
};

export const uploadMenImages = async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No images uploaded",
      });
    }

    const imageUrls = [];

    for (const file of files) {
      const imageUrl = `/images/${file.originalname.toLowerCase().split(" ").join("-")}`;

      const checkSql = "SELECT id FROM men WHERE image_url = ?";
      const existing = await queryPromise(checkSql, [imageUrl]);

      if (existing.length === 0) {
        const sql = "INSERT INTO men (image_url, category) VALUES (?, ?)";
        await queryPromise(sql, [imageUrl, file.fieldname]);
      }

      imageUrls.push(imageUrl);
    }

    return res.status(201).json({
      success: true,
      message: "Images uploaded successfully",
      imageUrls: imageUrls,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getMenImages = (req, res) => {
  try {
    if (req.method === 'POST' && req.body.images) {
      const { images } = req.body;
      const imagePaths = images.map(img => `/images/${img}`);
      const placeholders = imagePaths.map(() => '?').join(',');
      const sql = `SELECT * FROM men WHERE image_url IN (${placeholders})`;

      db.query(sql, imagePaths, (err, result) => {
        if (err) {
          return res.status(400).json({
            success: false,
            message: "Error fetching images",
          });
        }

        return res.status(200).json({
          success: true,
          data: result,
          message: "Images fetched successfully"
        });
      });
    } else {
      const { category } = req.query;
      
      let sql = 'SELECT * FROM men';
      let params = [];

      if (category) {
        sql += ' WHERE category = ?';
        params = [category];
      }

      db.query(sql, params, (err, result) => {
        if (err) {
          return res.status(400).json({
            success: false,
            message: "Error fetching images",
          });
        }

        return res.status(200).json({
          success: true,
          data: result,
          message: "Images fetched successfully"
        });
      });
    }
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

export const deleteMenImage = (req, res) => {
  try {
    const { id } = req.params;
    
    const sql = 'DELETE FROM men WHERE id = ?';
    db.query(sql, [id], (err, result) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: "Error deleting image",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Image deleted successfully"
      });
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message
    });
  }
};
