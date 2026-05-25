import db from '../../connections.js';
import fs from 'fs';

export const saveAddress = (req, res) => {
  // Assumes `privacyToken` middleware sets req.user
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ success: false, msg: "Unauthorized" });
  }

  if (!req.file) {
    return res.status(400).json({ success: false, msg: "Address file not found. Ensure you are sending it via multer." });
  }

  let addressData;
  try {
    const fileContent = fs.readFileSync(req.file.path, 'utf8');
    addressData = JSON.parse(fileContent);
  } catch (err) {
    return res.status(400).json({ success: false, msg: "Invalid address file format" });
  }

  const { name, mobile, pinCode, houseNo, town, locality, city, state, addressType, isDefault } = addressData;

  if (!name || !mobile || !pinCode || !houseNo || !town || !locality || !city || !state) {
    return res.status(400).json({ success: false, msg: "All required fields must be provided" });
  }

  const insertQuery = `
    INSERT INTO user_address 
    (user_id, name, mobile, pin_code, house_no, town, locality, city, state, address_type, is_default) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    userId, name, mobile, pinCode, houseNo, town, locality, city, state, 
    addressType || 'Home', 
    isDefault ? 1 : 0
  ];

  db.query(insertQuery, values, (err, result) => {
    if (err) {
      console.error("Database error saving address:", err);
      return res.status(500).json({ success: false, msg: "Failed to save address" });
    }

    const fetchQuery = "SELECT * FROM user_address WHERE id = ?";
    db.query(fetchQuery, [result.insertId], (err, fetchResult) => {
      if (err) {
        return res.status(500).json({ success: false, msg: "Address saved but failed to retrieve" });
      }
      return res.status(201).json({
        success: true,
        msg: "Address saved successfully",
        address: fetchResult[0]
      });
    });
  });
};

export const getAddresses = (req, res) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ success: false, msg: "Unauthorized" });
  }

  const fetchQuery = "SELECT * FROM user_address WHERE user_id = ?";
  db.query(fetchQuery, [userId], (err, results) => {
    if (err) {
      console.error("Database error fetching addresses:", err);
      return res.status(500).json({ success: false, msg: "Failed to fetch addresses" });
    }

    return res.status(200).json({
      success: true,
      addresses: results
    });
  });
};
