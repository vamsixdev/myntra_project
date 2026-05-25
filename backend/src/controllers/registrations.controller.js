import jwt from 'jsonwebtoken';
import db from '../../connections.js'
import transporter from '../utils/mailer.js';

const isDebugOtpEnabled = process.env.ALLOW_DEBUG_OTP === 'true';

const buildOtpResponse = (payload) => {
  const { generatedOtp, ...safePayload } = payload;

  if (isDebugOtpEnabled) {
    return {
      ...safePayload,
      debugOtp: generatedOtp
    };
  }

  return safePayload;
};

const getBearerTokenPayload = (authHeader) => {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.split(" ")[1];

  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

export const generateotp = () => {
  const chars = '0123456789';
  let otp = '';
  for (let i = 0; i < 6; i++) {
    otp += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return otp;
};



export const register = (req, res) => {
  const { input } = req.body;

  if (!input) {
    return res.status(400).json({ msg: "Please provide mobile number or email", success: false });
  }

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
  const isMobile = /^\d{10}$/.test(input);

  if (!isEmail && !isMobile) {
    return res.status(400).json({ msg: "Invalid input. Please provide a valid email or mobile number", success: false });
  }

  const insertUserQuery = isEmail 
    ? "INSERT INTO users (email) VALUES (?)"
    : "INSERT INTO users (number) VALUES (?)";

  const queries = {
    checkuserbyemail: "SELECT * FROM users WHERE email = ?",
    checkuserbynum: "SELECT * FROM users WHERE number = ?"
  }

  if (isEmail) {
    db.query(queries.checkuserbyemail, [input], (err, result) => {
      if (err) {
        return res.status(500).json({ msg: "server err", success: false });
      }

      if (result.length > 0) {
        return res.status(200).json({
          msg: "user already exits, please login",
          success: true
        });
      } else {
        db.query(insertUserQuery, [input], (err, result) => {
          if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ msg: "Server error", success: false });
          }

          const userID = result.insertId;

          return res.status(200).json({
            msg: "User registered successfully",
            userstatus: "registered",
            userID: userID,
            success: true
          });
        });
      }
    });
  }

  if (isMobile) {
    db.query(queries.checkuserbynum, [input], (err, result) => {
      if (err) {
        return res.status(500).json({ success: false, msg: "server error" });
      }
      if (result.length > 0) {
        return res.status(200).json({ success: true, msg: "user already exists, please login" });
      } else {
        db.query(insertUserQuery, [input], (err, result) => {
          if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ msg: "Server error", success: false });
          }

          const userID = result.insertId;

          return res.status(200).json({
            msg: "User registered successfully",
            userstatus: "registered",
            userID: userID,
            success: true
          });
        });
      }
    });
  }
};

export const getAllusersByToken = async (req,res)=> {
  try {
    const decoded = getBearerTokenPayload(req.headers.authorization);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid or missing token"
      });
    }

     const sql = 'SELECT * FROM users';
     db.query(sql, (error, result)=>{
      if(error){
        console.log(error)
      }else{
        return res.status(200).json({
          success : true,
          message : "All Users fetched Successfully",
          data : result
        })
      }
     })
  } catch (error) {
    console.log(error)
  }
}

export const getuserbyID = (req, res) => {
  try{
    const id  = parseInt(req.params.ID);

     if(isNaN(id)) {
      return res.status(400).json({msg: "bad request"});
   } 

   if(!id) {
     return res.status(400).json({msg: "bad request"})
   }
   const getuser = "SELECT * FROM users WHERE ID = ?";
   db.query(getuser, [id], (err, result) => {
    if(err) {
      return res.status(500).json({
        success: false,
        msg: "internal server error"
      });
    }

    if(result.length === 0) {
      return res.status(404).json({
        success: false,
        msg: "user not found"
      });
    }

    return res.status(200).json({
      success: true,
      msg: "fetched user successfully",
      user: result[0]
    });
   });

  } catch(e) {
    return res.status(500).json({msg: e.message});
  }
}



export const login = (req, res) => {
  const { input } = req.body;
  console.log(input);
  if (!input) {
    return res.status(400).json({ msg: "Please provide mobile number or email", success: false });
  }

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
  const isMobile = /^\d{10}$/.test(input);

  if (!isEmail && !isMobile) {
    return res.status(400).json({ msg: "Invalid input. Please provide a valid email or mobile number", success: false });
  }

  if (isMobile) {
    const queries = {
      checkUser: "SELECT * FROM users WHERE number = ?",
      checkOtp: "SELECT * FROM otps WHERE userID = ?",
      updateOtp: "UPDATE otps SET otp = ? WHERE userID = ?",
      insertOtp: "INSERT INTO otps (userID, otp) VALUES (?, ?)"
    };

    db.query(queries.checkUser, [input], (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ msg: "Server error", success: false });
      }

      if (results.length > 0) {
        const userID = results[0].ID;
        const newOtp = generateotp();

        db.query(queries.checkOtp, [userID], (err2, otpResults) => {
          if (err2) {
            console.error("Database error:", err2);
            return res.status(500).json({ msg: "Server error", success: false });
          }

          if (otpResults.length > 0) {
            db.query(queries.updateOtp, [newOtp, userID], (err3) => {
              if (err3) {
                console.error("Database error:", err3);
                return res.status(500).json({ msg: "Server error", success: false });
              }

              const token = jwt.sign(
                { id: userID, email: input },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
              );

              return res.status(200).json(buildOtpResponse({
                msg: "OTP sent",
                userstatus: "already_registered",
                userID: userID,
                generatedOtp: newOtp,
                token: token,
                success: true
              }));
            });
          } else {
            db.query(queries.insertOtp, [userID, newOtp], (err3) => {
              if (err3) {
                console.error("Database error:", err3);
                return res.status(500).json({ msg: "Server error", success: false });
              }

              const token = jwt.sign(
                { id: userID, email: input },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
              );

              return res.status(200).json(buildOtpResponse({
                msg: "OTP sent",
                userstatus: "already_registered",
                userID: userID,
                generatedOtp: newOtp,
                token: token,
                success: true
              }));
            });
          }
        });
      } else {
        return res.status(404).json({
          msg: "User not found, please register",
          success: false
        });
      }
    });
  } else if (isEmail) {
    const queries = {
      checkUser: "SELECT * FROM users WHERE email = ?",
      checkOtp: "SELECT * FROM otps WHERE userID = ?",
      updateOtp: "UPDATE otps SET otp = ? WHERE userID = ?",
      insertOtp: "INSERT INTO otps (userID, otp) VALUES (?, ?)"
    };

    db.query(queries.checkUser, [input], (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ msg: "Server error", success: false });
      }

      if (results.length > 0) {
        const userID = results[0].ID;
        const newOtp = generateotp();

        db.query(queries.checkOtp, [userID], (err2, otpResults) => {
          if (err2) {
            console.error("Database error:", err2);
            return res.status(500).json({ msg: "Server error", success: false });
          }

          if (otpResults.length > 0) {
            db.query(queries.updateOtp, [newOtp, userID], (err3) => {
              if (err3) {
                console.error("Database error:", err3);
                return res.status(500).json({ msg: "Server error", success: false });
              }

              const token = jwt.sign(
                { id: userID, email: input },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
              );

              try{
                  transporter.sendMail({
                    from: `"vamsi" <${process.env.EMAIL_USER}>`,
                    to: input,
                    subject: "Registered successfully",
                    html: `<p>Your OTP is ${newOtp}</p>`
                  });
              } catch(e) {
                console.log("error sending email", e.message)
              }

              return res.status(200).json(buildOtpResponse({
                msg: "OTP sent",
                userstatus: "already_registered",
                userID: userID,
                generatedOtp: newOtp,
                token: token,
                success: true
              }));
            });
          } else {
            db.query(queries.insertOtp, [userID, newOtp], (err3) => {
              if (err3) {
                console.error("Database error:", err3);
                return res.status(500).json({ msg: "Server error", success: false });
              }

              const token = jwt.sign(
                { id: userID, email: input },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
              );

              return res.status(200).json(buildOtpResponse({
                msg: "OTP sent",
                userstatus: "already_registered",
                userID: userID,
                generatedOtp: newOtp,
                token: token,
                success: true
              }));
            });
          }
        });
      } else {
        return res.status(404).json({
          msg: "User not found, please register",
          success: false
        });
      }
    });
  }
};

export const verifyOtp = (req, res) => {
  const { userID, otp } = req.body;

  if (!userID || !otp) {
    return res.status(400).json({ msg: "Please provide userID and otp", success: false });
  }

  const verifyOtpQuery = "SELECT * FROM otps WHERE userID = ? AND otp = ?";
  
  db.query(verifyOtpQuery, [userID, otp], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ msg: "Server error", success: false });
    }

    if (results.length > 0) {
      
      const finalToken = jwt.sign(
        { id: userID },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
     

      return res.status(200).json({
        msg: "OTP verified successfully/login successfully",
        success: true,
        token: finalToken
      });
    } else {
      return res.status(401).json({ 
        msg: "Invalid OTP",
        success: false 
      });
    }
  });
};

export const resendotp = (req, res) => {
   const {userID} = req.query;
   
   if(!userID) {
    return res.status(400).json({msg: "userID not recieved"});
   }
   try {
    const decoded = getBearerTokenPayload(req.headers.authorization);
    if (!decoded || String(decoded.id) !== String(userID)) {
      return res.status(401).json({
        success: false,
        msg: "Invalid or missing token"
      });
    }

    const updateotp = "UPDATE otps SET otp = ? WHERE userID = ?";
    let newOtp = generateotp();
    db.query(updateotp, [newOtp, userID], (err, result) => {
      if(err) {
        return res.status(500).json({
          success: false,
          msg: "unable to update otp for this user"
        });
      }

      return res.status(200).json(buildOtpResponse({
      success: true,
      msg: "OTP resent successfully",
      userid: userID,
      generatedOtp: newOtp
     }));
    });
   } catch(e){
    return res.status(500).json({
      msg: e.message,
      success: false
    });
   }
}

export const loginwithtoken = (req, res) => {
  const decoded = getBearerTokenPayload(req.headers.authorization);

  if (!decoded) {
    return res.status(401).json({
      success: false,
      msg: "Invalid or missing token"
    });
  }

  try {
    const userID = decoded.id;

    const getUserQuery = "SELECT * FROM users WHERE ID = ?";
    db.query(getUserQuery, [userID], (err, result) => {
      if (err) {
        return res.status(500).json({ success: false, msg: "Server error" });
      }

      if (result.length === 0) {
        return res.status(404).json({ success: false, msg: "User not found" });
      }

      return res.status(200).json({
        success: true,
        msg: "Login successful",
        user: result[0]
      });
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      msg: "Invalid or expired token"
    });
  }
};

export const imageUpload = async(req, res) => {
      
  try {
  
    const file = req.files?.image?.[0];

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const imageUrl = `/images/${file.filename}`;

    const sql = "INSERT INTO images (image) VALUES (?)";

    db.query(sql, [imageUrl], (error, result) => {
      if (error) {
        return res.status(500).json({
          success: false,
          message: "Error uploading image",
        });
      }

      return res.status(201).json({
        success: true,
        message: "Image uploaded successfully",
        imageUrl: imageUrl,
      });
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export const getallimages = (req, res) => {
  try{
    const sql = 'SELECT * FROM images';
    db.query(sql, (err, result) => {
      if(err) {
        return res.status(400).json({
          success: false,
        });
      }

      return res.status(200).json({
        data: result,
        success: true,
        msg: "Images fetched successfully"
      });
    })
  } catch(e){
    return res.status(500).json({
      success: false,
      msg: e.message
    });
  }

  
}
