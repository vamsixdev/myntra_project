import jwt from "jsonwebtoken";

export const privacyToken = (req, res, next) => {

   const authHeader = req.headers.authorization;
   console.log("authorization header", authHeader);


   if(!authHeader){
      return res.status(401).json({
         success: false,
         msg: "token required"
      });
   }

   const token = authHeader.split(" ")[1];
   console.log("extracted token", token);


   jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if(err) {
         console.log("jwt error", err.message);
         return res.status(403).json({
            msg: "invalid or expired token",
            success: false
         });
      }

      req.user = decoded;
      next();
   });

}
// this file is constant