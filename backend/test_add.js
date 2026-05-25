import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

async function testAdd() {
  try {
    const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

    const form = new FormData();
    form.append('product_id', '1');
    form.append('size', 'M');
    form.append('category', 'tshirt');
    form.append('name', 'Men Moisture Wicking Solid Round Neck T-shirt');
    form.append('brand', 'CULT');
    form.append('price', '679');
    
    // appending a dummy file
    form.append('image', Buffer.from('dummy image content'), {
      filename: 'tshirt-1.jpg',
      contentType: 'image/jpeg',
    });

    const res = await axios.post('http://localhost:5000/api/add-to-bag', form, {
      headers: {
        ...form.getHeaders(),
        Authorization: `Bearer ${token}`
      }
    });

    console.log("Success:", res.data);
  } catch (e) {
    if (e.response) {
      console.log("Error Response:", e.response.data);
    } else {
      console.log("Error:", e.message);
    }
  }
}
testAdd();