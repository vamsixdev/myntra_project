import db from '../../connections.js';

const queryPromise = (sql, params) => {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
  });
};

export const syncWomenImages = async (req, res) => {
  try {
    const files = req.files || [];

    // 1. Upload logic (if files are present)
    if (files.length > 0) {
      for (const file of files) {
        const imageUrl = `/images/${file.originalname.toLowerCase().split(" ").join("-")}`;
        
        // Use fieldname as category, assuming frontend sends it this way
        const category = file.fieldname;

        const checkSql = "SELECT id FROM women WHERE image_url = ?";
        const existing = await queryPromise(checkSql, [imageUrl]);

        if (existing.length === 0) {
          const insertSql = "INSERT INTO women (image_url, category) VALUES (?, ?)";
          await queryPromise(insertSql, [imageUrl, category]);
        }
      }
    }

    // 2. Fetch logic (always run after upload to return the latest state)
    let sql = 'SELECT * FROM women';
    const allImages = await queryPromise(sql, []);

    return res.status(200).json({
      success: true,
      message: "Images synced successfully",
      data: allImages,
    });

  } catch (error) {
    console.error("Error in syncWomenImages:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
