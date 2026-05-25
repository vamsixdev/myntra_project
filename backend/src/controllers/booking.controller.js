import db from '../../connections.js';



export const deleteitem = (req, res) => {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, msg: "Unauthorized" });

    const cartItemId = req.params.id;

    if(!cartItemId) {
        return res.status(400).json({ success: false, msg: "Cart Item ID required" });
    }

    const delsql = "DELETE FROM cart_items WHERE id = ? AND user_id = ?";
    db.query(delsql, [cartItemId, userId], (err, result) => {
        if(err) {
            return res.status(500).json({
                success: false,
                msg: "server error"
            });
        }
        return res.status(200).json({
            success: true,
            msg: "item deleted successfully"
        });
    });
};


// Add to Bag API
export const addToBag = (req, res) => {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, msg: "Unauthorized" });

    const { category, product_id, name, brand, price, size } = req.body;
    let imageUrl = '';
    
    if (req.file) {
        imageUrl = `/images/${req.file.filename}`;
    } else {
        imageUrl = req.body.image_url || '';
    }


    if (!category || !product_id || !name || !price) {
        return res.status(400).json({ success: false, msg: "Missing required fields" });
    }

 

    // Notice we don't set status, it defaults to 'in_cart'
    
    const insertQuery = `
        INSERT INTO cart_items (user_id, category, product_id, name, brand, price, size, imageurl)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(insertQuery, [userId, category, product_id, name, brand, price, size || 'M', imageUrl], (err, result) => {
        if (err) {
            console.error("Error adding to bag:", err);
            return res.status(500).json({ success: false, msg: "Server error" });
        }
        res.status(200).json({ success: true, msg: "Added to bag successfully", id: result.insertId });
    });
};


export const getCart = (req, res) => {
    const userId = req.body.user_id || req.user?.id;
    if (!userId) return res.status(401).json({ success: false, msg: "Unauthorized" });

    // ONLY fetch items that are still 'in_cart'
    const fetchQuery = `SELECT * FROM cart_items WHERE user_id = ? AND status = 'in_cart'`;

    db.query(fetchQuery, [userId], (err, results) => {
        if (err) {
            console.error("Error fetching cart:", err);
            return res.status(500).json({ success: false, msg: "Server error" });
        }

        const product = { user_id: userId };
        
        results.forEach(item => {
            const cat = item.category || 'other';
            if (!product[cat]) {
                product[cat] = [];
            }

            product[cat].push({
                cart_item_id: item.id,
                id: item.product_id,
                name: item.name,
                status: item.status,
                brand: item.brand,
                price: item.price,
                size: item.size,
                imageurl: item.imageurl
            });
        });

        res.status(200).json({ success: true, product });
    });
};

// Create Order/Booking API (Final Database Logic)
export const createBooking = (req, res) => {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, msg: "Unauthorized" });

    // Now expecting an array of specific cart_item_ids the user wants to buy
    const { cart_item_ids, address } = req.body;

    if (!cart_item_ids || !Array.isArray(cart_item_ids) || cart_item_ids.length === 0 || !address) {
        return res.status(400).json({ success: false, msg: "Missing selected items or address" });
    }

    // 1. Fetch the selected items to calculate the total price securely on the backend
    
    const fetchQuery = `SELECT id, price FROM cart_items WHERE id IN (?) AND user_id = ? AND status = 'in_cart'`;

    db.query(fetchQuery, [cart_item_ids, userId], (err, items) => {
        if (err) {
            console.error("Error fetching items for pricing:", err);
            return res.status(500).json({ success: false, msg: "Server error" });
        }

        if (items.length === 0) {
            return res.status(400).json({ success: false, msg: "No valid items found in cart" });
        }

        // 2. Calculate Pricing from the database prices
        let totalPrice = 0;
        items.forEach(item => {
            const itemPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
            totalPrice += itemPrice;
        });

        // 3. Set Delivery Date (3 days from now)
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + 3);
        
        const formattedAddress = typeof address === 'object' ? JSON.stringify(address) : address;

        // 4. Insert into the `pricing` table (acts as the Order Header)
        const insertPricingQuery = `
            INSERT INTO pricing (user_id, total_price, address, delivery_date)
            VALUES (?, ?, ?, ?)
        `;

        db.query(insertPricingQuery, [userId, totalPrice, formattedAddress, deliveryDate], (err, result) => {
            if (err) {
                console.error("Error creating pricing record:", err);
                return res.status(500).json({ success: false, msg: "Server error" });
            }

            const pricingId = result.insertId;

            // 5. Update the selected Cart Items to 'ordered' and link them to the pricing_id
            const updateCartQuery = `
                UPDATE cart_items 
                SET status = 'ordered', pricing_id = ? 
                WHERE id IN (?) AND user_id = ?
            `;

            db.query(updateCartQuery, [pricingId, cart_item_ids, userId], (updateErr) => {
                if (updateErr) {
                    console.error("Error updating cart items:", updateErr);
                    return res.status(500).json({ success: false, msg: "Server error updating cart" });
                }

                res.status(200).json({ 
                    success: true, 
                    msg: "Order placed successfully", 
                    pricing_id: pricingId,
                    total_price: totalPrice,
                    delivery_date: deliveryDate
                });
            });
        });
    });
};