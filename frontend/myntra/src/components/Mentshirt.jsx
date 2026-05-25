import React, { useEffect, useState } from 'react'
import Card from '../utils/card.js'
import { useNavigate, useParams } from 'react-router-dom'; 
import axios from 'axios';
import { API_URL } from '../config/api';

import '../styles/Card.scss';


import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';



import tshirt1 from '../assets/t-shirt-1.png'
import cultSide from '../assets/cult-side-tshirt.jpg'
import cult1 from '../assets/cult1-tshirt.png'
import cult2 from '../assets/cult2-tshirt.png'
import cult3 from '../assets/cult3-tshirt.mp4'
import cult4 from '../assets/cult4-tshirt.png'
import cult5 from '../assets/cult5-tshirt.png'
import cult6 from '../assets/cult6-tshirt.png'
import cult7 from '../assets/cult7-tshirt.png'
import cult8 from '../assets/cult8-tshirt.png'
import tshirt2 from '../assets/t-shirt-2.png'
import tshirt3 from '../assets/t-shirt-3.webp'
import tshirt4 from '../assets/t-shirt-4.png'
import tshirt5 from '../assets/t-shirt-5.webp'
import tshirt6 from '../assets/t-shirt-6.webp'
import tshirt7 from '../assets/t-shirt-7.webp'
import tshirt8 from '../assets/t-shirt-8.webp'
import tshirt9 from '../assets/t-shirt-9.webp'
import tshirt10 from '../assets/t-shirt-10.webp'
import tshirt11 from '../assets/t-shirt-11.webp'
import tshirt12 from '../assets/t-shirt-12.webp'
import tshirt13 from '../assets/t-shirt-13.webp'
import tshirt14 from '../assets/t-shirt-14.webp'
import tshirt15 from '../assets/t-shirt-15.webp'
import tshirt16 from '../assets/t-shirt-16.webp'
import tshirt17 from '../assets/t-shirt-17.webp'
import tshirt18 from '../assets/t-shirt-18.webp'
import tshirt19 from '../assets/t-shirt-19.webp'
import tshirt20 from '../assets/t-shirt-20.webp'
import tshirt21 from '../assets/t-shirt-21.webp'
import tshirt22 from '../assets/t-shirt-22.webp'
import tshirt23 from '../assets/t-shirt-23.webp'
import tshirt24 from '../assets/t-shirt-24.webp'
import tshirt25 from '../assets/t-shirt-25.webp'
import tshirt26 from '../assets/t-shirt-26.webp'
import tshirt27 from '../assets/t-shirt-27.webp'
import tshirt28 from '../assets/t-shirt-28.webp'
import tshirt29 from '../assets/t-shirt-29.webp'
import tshirt30 from '../assets/t-shirt-30.webp'
import tshirt31 from '../assets/t-shirt-31.webp'
import tshirt32 from '../assets/t-shirt-32.webp'
import tshirt33 from '../assets/t-shirt-33.webp'
import tshirt34 from '../assets/t-shirt-34.webp'
import tshirt35 from '../assets/t-shirt-35.webp'
import tshirt36 from '../assets/t-shirt-36.webp'
import tshirt37 from '../assets/t-shirt-37.webp'
import tshirt38 from '../assets/t-shirt-38.webp'
import tshirt39 from '../assets/t-shirt-39.webp'
import tshirt40 from '../assets/t-shirt-40.webp'
import tshirt41 from '../assets/t-shirt-41.webp'
import tshirt42 from '../assets/t-shirt-42.webp'
import tshirt43 from '../assets/t-shirt-43.webp'
import tshirt44 from '../assets/t-shirt-44.webp'
import tshirt45 from '../assets/t-shirt-45.webp'
import tshirt46 from '../assets/t-shirt-46.webp'
import tshirt47 from '../assets/t-shirt-47.webp'
import tshirt48 from '../assets/t-shirt-48.webp'
import tshirt49 from '../assets/t-shirt-49.webp'
import tshirt50 from '../assets/t-shirt-50.webp'
import tshirt51 from '../assets/t-shirt-51.webp'
import tshirt52 from '../assets/t-shirt-52.webp'
import tshirt53 from '../assets/t-shirt-53.webp'
import tshirt54 from '../assets/t-shirt-54.webp'
import tshirt55 from '../assets/t-shirt-55.webp'
import tshirt56 from '../assets/t-shirt-56.webp'
import tshirt57 from '../assets/t-shirt-57.webp'
import tshirt58 from '../assets/t-shirt-58.webp'
import tshirt59 from '../assets/t-shirt-59.webp'
import tshirt60 from '../assets/t-shirt-60.webp'
import tshirt61 from '../assets/t-shirt-61.webp'
import tshirt62 from '../assets/t-shirt-62.webp'
import tshirt63 from '../assets/t-shirt-63.webp'
import tshirt64 from '../assets/t-shirt-64.webp'
import tshirt65 from '../assets/t-shirt-65.webp'
import tshirt66 from '../assets/t-shirt-66.webp'
import tshirt67 from '../assets/t-shirt-67.webp'
import tshirt68 from '../assets/t-shirt-68.webp'
import tshirt69 from '../assets/t-shirt-69.webp'
import tshirt70 from '../assets/t-shirt-70.webp'
import tshirt71 from '../assets/t-shirt-71.webp'
import tshirt72 from '../assets/t-shirt-72.webp'
import tshirt73 from '../assets/t-shirt-73.webp'
import tshirt74 from '../assets/t-shirt-74.webp'
import tshirt75 from '../assets/t-shirt-75.webp'
import tshirt76 from '../assets/t-shirt-76.webp'
import tshirt77 from '../assets/t-shirt-77.webp'
import tshirt78 from '../assets/t-shirt-78.webp'
import tshirt79 from '../assets/t-shirt-79.webp'
import tshirt80 from '../assets/t-shirt-80.webp'
import tshirt81 from '../assets/t-shirt-81.webp'
import tshirt82 from '../assets/t-shirt-82.webp'
import tshirt83 from '../assets/t-shirt-83.webp'
import tshirt84 from '../assets/t-shirt-84.webp'
import tshirt85 from '../assets/t-shirt-85.webp'
import tshirt86 from '../assets/t-shirt-86.webp'
import tshirt87 from '../assets/t-shirt-87.webp'
import tshirt88 from '../assets/t-shirt-88.webp'
import tshirt89 from '../assets/t-shirt-89.webp'
import tshirt90 from '../assets/t-shirt-90.webp'
import tshirt91 from '../assets/t-shirt-91.webp'
import tshirt92 from '../assets/t-shirt-92.webp'
import tshirt93 from '../assets/t-shirt-93.webp'
import tshirt94 from '../assets/t-shirt-94.webp'
import tshirt95 from '../assets/t-shirt-95.webp'
import tshirt96 from '../assets/t-shirt-96.webp'
import tshirt97 from '../assets/t-shirt-97.webp'
import tshirt98 from '../assets/t-shirt-98.webp'
import tshirt99 from '../assets/t-shirt-99.webp'
import tshirt100 from '../assets/t-shirt-100.webp';

import kurta1 from '../assets/kurta1.jpg';
import kurta2 from '../assets/kurta2.jpg';
import kurta3 from '../assets/kurta3.jpg';
import kurta4 from '../assets/kurta4.jpg';
import kurta5 from '../assets/kurta5.jpg';
import kurta6 from '../assets/kurta6.jpg';
import kurta7 from '../assets/kurta7.jpg';
import kurta8 from '../assets/kurta8.jpg';
import kurta9 from '../assets/kurta9.jpg';
import kurta10 from '../assets/kurta10.jpg';
import kurta11 from '../assets/kurta11.jpg';
import kurta12 from '../assets/kurta12.jpg';
import kurta13 from '../assets/kurta13.jpg';
import kurta14 from '../assets/kurta14.jpg';
import kurta15 from '../assets/kurta15.jpg';

import k_5_1 from '../assets/k-5-1.png';
import k_5_2 from '../assets/k-5-2.png';
import k_5_3 from '../assets/k-5-3.png';
import k_5_4 from '../assets/k-5-4.png';
import k_5_5 from '../assets/k-5-5.png';


import { IoMdSearch } from "react-icons/io";
import { MdClose } from "react-icons/md";


const getRandomSizes = (index) => {
  const sizeCombinations = [
    ["S", "M", "L", "XL"],
    ["M", "L", "XL", "XXL"],
    ["S", "M", "L"],
    ["L", "XL", "XXL"],
    ["S", "M"],
    ["M", "L"],
    ["XS", "S", "M"],
    ["XL", "XXL"],
    ["S", "M", "L", "XL", "XXL"],
    ["M", "L", "XL"],
  ];
  return sizeCombinations[index % sizeCombinations.length];
};

const tshirts = [
  { id: 1, img: tshirt1, brand: "CULT", name: "Men Solid T-shirt", price: "Rs. 679", color: "black", sizes: ["S", "M", "L", "XL"], extraImages: [cultSide, cult1, cult2, cult3, cult4, cult5, cult6, cult7, cult8]},
  { id: 2, img: tshirt2, brand: "CULT", name: "Men Printed T-shirt", price: "Rs. 699", color: "white", sizes: ["M", "L", "XL", "XXL"] },
  { id: 3, img: tshirt3, brand: "HRX by hrithik roshan", name: "Rapid-Dry Training T-shirt", price: "Rs. 359", color: "blue", sizes: ["S", "M", "L"] },
  { id: 4, img: tshirt4, brand: "CULT", name: "Men Graphic T-shirt", price: "Rs. 749", color: "black", sizes: ["M", "L", "XL", "XXL"] },
  { id: 5, img: tshirt5, brand: "CULT", name: "Men Striped T-shirt", price: "Rs. 649", color: "navy blue", sizes: ["S", "M", "L"] },
  { id: 6, img: tshirt6, brand: "CULT", name: "Men V-Neck T-shirt", price: "Rs. 579", color: "grey", sizes: ["L", "XL", "XXL"] },
  { id: 7, img: tshirt7, brand: "CULT", name: "Men Round Neck T-shirt", price: "Rs. 629", color: "red", sizes: ["XS", "S", "M"] },
  { id: 8, img: tshirt8, brand: "CULT", name: "Men Polo T-shirt", price: "Rs. 899", color: "green", sizes: ["M", "L", "XL", "XXL"] },
  { id: 9, img: tshirt9, brand: "CULT", name: "Men Henley T-shirt", price: "Rs. 799", color: "yellow", sizes: ["S", "M", "L", "XL"] },
  { id: 10, img: tshirt10, brand: "CULT", name: "Men Raglan T-shirt", price: "Rs. 699", color: "orange", sizes: ["M", "L", "XL"] },
  { id: 11, img: tshirt11, brand: "CULT", name: "Men Full Sleeve T-shirt", price: "Rs. 849", color: "pink", sizes: ["L", "XL", "XXL"] },
  { id: 12, img: tshirt12, brand: "CULT", name: "Men Half Sleeve T-shirt", price: "Rs. 599", color: "purple", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 13, img: tshirt13, brand: "CULT", name: "Men Slim Fit T-shirt", price: "Rs. 729", color: "brown", sizes: ["S", "M"] },
  { id: 14, img: tshirt14, brand: "CULT", name: "Men Regular Fit T-shirt", price: "Rs. 679", color: "black", sizes: ["M", "L", "XL"] },
  { id: 15, img: tshirt15, brand: "CULT", name: "Men Oversized T-shirt", price: "Rs. 999", color: "white", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 16, img: tshirt16, brand: "CULT", name: "Men Muscle Fit T-shirt", price: "Rs. 779", color: "blue", sizes: ["XS", "S", "M"] },
  { id: 17, img: tshirt17, brand: "CULT", name: "Men Cotton T-shirt", price: "Rs. 549", color: "grey", sizes: ["S", "M", "L"] },
  { id: 18, img: tshirt18, brand: "CULT", name: "Men Linen Blend T-shirt", price: "Rs. 899", color: "navy blue", sizes: ["L", "XL", "XXL"] },
  { id: 19, img: tshirt19, brand: "CULT", name: "Men Jersey T-shirt", price: "Rs. 629", color: "red", sizes: ["M", "L", "XL"] },
  { id: 20, img: tshirt20, brand: "CULT", name: "Men Athletic T-shirt", price: "Rs. 849", color: "green", sizes: ["S", "M", "L", "XL"] },
  { id: 21, img: tshirt21, brand: "CULT", name: "Men Running T-shirt", price: "Rs. 799", color: "black", sizes: ["XS", "S", "M", "L"] },
  { id: 22, img: tshirt22, brand: "CULT", name: "Men Gym T-shirt", price: "Rs. 749", color: "yellow", sizes: ["M", "L", "XL", "XXL"] },
  { id: 23, img: tshirt23, brand: "CULT", name: "Men Yoga T-shirt", price: "Rs. 699", color: "orange", sizes: ["S", "M", "L"] },
  { id: 24, img: tshirt24, brand: "CULT", name: "Men Training T-shirt", price: "Rs. 829", color: "pink", sizes: ["L", "XL", "XXL"] },
  { id: 25, img: tshirt25, brand: "CULT", name: "Men Sports T-shirt", price: "Rs. 779", color: "purple", sizes: ["S", "M", "L", "XL"] },
  { id: 26, img: tshirt26, brand: "CULT", name: "Men Tennis T-shirt", price: "Rs. 859", color: "brown", sizes: ["M", "L", "XL"] },
  { id: 27, img: tshirt27, brand: "CULT", name: "Men Basketball T-shirt", price: "Rs. 899", color: "black", sizes: ["L", "XL", "XXL"] },
  { id: 28, img: tshirt28, brand: "CULT", name: "Men Football T-shirt", price: "Rs. 879", color: "white", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 29, img: tshirt29, brand: "CULT", name: "Men Cricket T-shirt", price: "Rs. 949", color: "blue", sizes: ["M", "L", "XL"] },
  { id: 30, img: tshirt30, brand: "CULT", name: "Men Cycling T-shirt", price: "Rs. 819", color: "grey", sizes: ["XS", "S", "M"] },
  { id: 31, img: tshirt31, brand: "CULT", name: "Men Hiking T-shirt", price: "Rs. 929", color: "navy blue", sizes: ["L", "XL", "XXL"] },
  { id: 32, img: tshirt32, brand: "CULT", name: "Men Travel T-shirt", price: "Rs. 759", color: "red", sizes: ["S", "M", "L", "XL"] },
  { id: 33, img: tshirt33, brand: "CULT", name: "Men Beach T-shirt", price: "Rs. 599", color: "green", sizes: ["M", "L", "XL"] },
  { id: 34, img: tshirt34, brand: "CULT", name: "Men Party Wear T-shirt", price: "Rs. 999", color: "yellow", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 35, img: tshirt35, brand: "CULT", name: "Men Casual Friday T-shirt", price: "Rs. 829", color: "orange", sizes: ["M", "L", "XL"] },
  { id: 36, img: tshirt36, brand: "CULT", name: "Men Office T-shirt", price: "Rs. 879", color: "pink", sizes: ["L", "XL", "XXL"] },
  { id: 37, img: tshirt37, brand: "CULT", name: "Men Streetwear T-shirt", price: "Rs. 949", color: "purple", sizes: ["S", "M", "L", "XL"] },
  { id: 38, img: tshirt38, brand: "CULT", name: "Men Urban T-shirt", price: "Rs. 899", color: "brown", sizes: ["XS", "S", "M"] },
  { id: 39, img: tshirt39, brand: "CULT", name: "Men Classic T-shirt", price: "Rs. 649", color: "black", sizes: ["M", "L", "XL", "XXL"] },
  { id: 40, img: tshirt40, brand: "CULT", name: "Men Vintage T-shirt", price: "Rs. 779", color: "white", sizes: ["S", "M", "L"] },
  { id: 41, img: tshirt41, brand: "CULT", name: "Men Retro T-shirt", price: "Rs. 729", color: "blue", sizes: ["L", "XL", "XXL"] },
  { id: 42, img: tshirt42, brand: "CULT", name: "Men Modern T-shirt", price: "Rs. 849", color: "grey", sizes: ["S", "M", "L", "XL"] },
  { id: 43, img: tshirt43, brand: "CULT", name: "Men Minimal T-shirt", price: "Rs. 679", color: "navy blue", sizes: ["M", "L", "XL"] },
  { id: 44, img: tshirt44, brand: "CULT", name: "Men Bold T-shirt", price: "Rs. 759", color: "red", sizes: ["L", "XL", "XXL"] },
  { id: 45, img: tshirt45, brand: "CULT", name: "Men Premium T-shirt", price: "Rs. 1199", color: "green", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 46, img: tshirt46, brand: "CULT", name: "Men Luxury T-shirt", price: "Rs. 1299", color: "yellow", sizes: ["M", "L", "XL"] },
  { id: 47, img: tshirt47, brand: "CULT", name: "Men Designer T-shirt", price: "Rs. 1099", color: "orange", sizes: ["XS", "S", "M"] },
  { id: 48, img: tshirt48, brand: "CULT", name: "Men Fashion T-shirt", price: "Rs. 899", color: "pink", sizes: ["S", "M", "L", "XL"] },
  { id: 49, img: tshirt49, brand: "CULT", name: "Men Trendy T-shirt", price: "Rs. 829", color: "purple", sizes: ["M", "L", "XL", "XXL"] },
  { id: 50, img: tshirt50, brand: "CULT", name: "Men Style T-shirt", price: "Rs. 949", color: "brown", sizes: ["S", "M", "L"] },
  { id: 51, img: tshirt51, brand: "CULT", name: "Men Essential T-shirt", price: "Rs. 549", color: "black", sizes: ["XS", "S", "M", "L", "XL"] },
  { id: 52, img: tshirt52, brand: "CULT", name: "Men Basic T-shirt", price: "Rs. 499", color: "white", sizes: ["M", "L", "XL"] },
  { id: 53, img: tshirt53, brand: "CULT", name: "Men Everyday T-shirt", price: "Rs. 579", color: "blue", sizes: ["S", "M", "L", "XL"] },
  { id: 54, img: tshirt54, brand: "CULT", name: "Men Weekend T-shirt", price: "Rs. 699", color: "grey", sizes: ["L", "XL", "XXL"] },
  { id: 55, img: tshirt55, brand: "CULT", name: "Men Summer T-shirt", price: "Rs. 599", color: "navy blue", sizes: ["S", "M", "L"] },
  { id: 56, img: tshirt56, brand: "CULT", name: "Men Winter T-shirt", price: "Rs. 799", color: "red", sizes: ["M", "L", "XL", "XXL"] },
  { id: 57, img: tshirt57, brand: "CULT", name: "Men Spring T-shirt", price: "Rs. 649", color: "green", sizes: ["XS", "S", "M"] },
  { id: 58, img: tshirt58, brand: "CULT", name: "Men Autumn T-shirt", price: "Rs. 729", color: "yellow", sizes: ["L", "XL", "XXL"] },
  { id: 59, img: tshirt59, brand: "CULT", name: "Men All Season T-shirt", price: "Rs. 849", color: "orange", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 60, img: tshirt60, brand: "CULT", name: "Men Year Round T-shirt", price: "Rs. 779", color: "pink", sizes: ["M", "L", "XL"] },
  { id: 61, img: tshirt61, brand: "CULT", name: "Men Quick Dry T-shirt", price: "Rs. 899", color: "purple", sizes: ["S", "M", "L", "XL"] },
  { id: 62, img: tshirt62, brand: "CULT", name: "Men Moisture Wicking T-shirt", price: "Rs. 929", color: "brown", sizes: ["L", "XL", "XXL"] },
  { id: 63, img: tshirt63, brand: "CULT", name: "Men Breathable T-shirt", price: "Rs. 759", color: "black", sizes: ["XS", "S", "M"] },
  { id: 64, img: tshirt64, brand: "CULT", name: "Men Lightweight T-shirt", price: "Rs. 649", color: "white", sizes: ["M", "L", "XL"] },
  { id: 65, img: tshirt65, brand: "CULT", name: "Men Heavyweight T-shirt", price: "Rs. 999", color: "blue", sizes: ["L", "XL", "XXL"] },
  { id: 66, img: tshirt66, brand: "CULT", name: "Men Durable T-shirt", price: "Rs. 879", color: "grey", sizes: ["S", "M", "L", "XL"] },
  { id: 67, img: tshirt67, brand: "CULT", name: "Men Stretch T-shirt", price: "Rs. 819", color: "navy blue", sizes: ["XS", "S", "M", "L"] },
  { id: 68, img: tshirt68, brand: "CULT", name: "Men Flexible T-shirt", price: "Rs. 789", color: "red", sizes: ["M", "L", "XL", "XXL"] },
  { id: 69, img: tshirt69, brand: "CULT", name: "Men Comfort T-shirt", price: "Rs. 699", color: "green", sizes: ["S", "M", "L"] },
  { id: 70, img: tshirt70, brand: "CULT", name: "Men Soft T-shirt", price: "Rs. 729", color: "yellow", sizes: ["L", "XL", "XXL"] },
  { id: 71, img: tshirt71, brand: "CULT", name: "Men Smooth T-shirt", price: "Rs. 749", color: "orange", sizes: ["S", "M", "L", "XL"] },
  { id: 72, img: tshirt72, brand: "CULT", name: "Men Silky T-shirt", price: "Rs. 849", color: "pink", sizes: ["M", "L", "XL"] },
  { id: 73, img: tshirt73, brand: "CULT", name: "Men Matte T-shirt", price: "Rs. 679", color: "purple", sizes: ["L", "XL", "XXL"] },
  { id: 74, img: tshirt74, brand: "CULT", name: "Men Glossy T-shirt", price: "Rs. 759", color: "brown", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 75, img: tshirt75, brand: "CULT", name: "Men Satin T-shirt", price: "Rs. 999", color: "black", sizes: ["M", "L", "XL"] },
  { id: 76, img: tshirt76, brand: "CULT", name: "Men Velvet T-shirt", price: "Rs. 1199", color: "white", sizes: ["XS", "S", "M"] },
  { id: 77, img: tshirt77, brand: "CULT", name: "Men Wool Blend T-shirt", price: "Rs. 1099", color: "blue", sizes: ["L", "XL", "XXL"] },
  { id: 78, img: tshirt78, brand: "CULT", name: "Men Silk Blend T-shirt", price: "Rs. 1299", color: "grey", sizes: ["S", "M", "L", "XL"] },
  { id: 79, img: tshirt79, brand: "CULT", name: "Men Polyester T-shirt", price: "Rs. 599", color: "navy blue", sizes: ["M", "L", "XL"] },
  { id: 80, img: tshirt80, brand: "CULT", name: "Men Nylon T-shirt", price: "Rs. 699", color: "red", sizes: ["L", "XL", "XXL"] },
  { id: 81, img: tshirt81, brand: "CULT", name: "Men Rayon T-shirt", price: "Rs. 749", color: "green", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 82, img: tshirt82, brand: "CULT", name: "Men Viscose T-shirt", price: "Rs. 799", color: "yellow", sizes: ["M", "L", "XL"] },
  { id: 83, img: tshirt83, brand: "CULT", name: "Men Modal T-shirt", price: "Rs. 879", color: "orange", sizes: ["XS", "S", "M"] },
  { id: 84, img: tshirt84, brand: "CULT", name: "Men Bamboo T-shirt", price: "Rs. 929", color: "pink", sizes: ["L", "XL", "XXL"] },
  { id: 85, img: tshirt85, brand: "CULT", name: "Men Organic Cotton T-shirt", price: "Rs. 999", color: "purple", sizes: ["S", "M", "L", "XL"] },
  { id: 86, img: tshirt86, brand: "CULT", name: "Men Recycled T-shirt", price: "Rs. 849", color: "brown", sizes: ["M", "L", "XL"] },
  { id: 87, img: tshirt87, brand: "CULT", name: "Men Eco Friendly T-shirt", price: "Rs. 949", color: "black", sizes: ["L", "XL", "XXL"] },
  { id: 88, img: tshirt88, brand: "CULT", name: "Men Sustainable T-shirt", price: "Rs. 1099", color: "white", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 89, img: tshirt89, brand: "CULT", name: "Men Vegan T-shirt", price: "Rs. 899", color: "blue", sizes: ["M", "L", "XL"] },
  { id: 90, img: tshirt90, brand: "CULT", name: "Men Cruelty Free T-shirt", price: "Rs. 799", color: "grey", sizes: ["XS", "S", "M"] },
  { id: 91, img: tshirt91, brand: "CULT", name: "Men Fair Trade T-shirt", price: "Rs. 999", color: "navy blue", sizes: ["L", "XL", "XXL"] },
  { id: 92, img: tshirt92, brand: "CULT", name: "Men Ethical T-shirt", price: "Rs. 879", color: "red", sizes: ["S", "M", "L", "XL"] },
  { id: 93, img: tshirt93, brand: "CULT", name: "Men Handmade T-shirt", price: "Rs. 1199", color: "green", sizes: ["M", "L", "XL", "XXL"] },
  { id: 94, img: tshirt94, brand: "CULT", name: "Men Artisan T-shirt", price: "Rs. 1299", color: "yellow", sizes: ["S", "M", "L"] },
  { id: 95, img: tshirt95, brand: "CULT", name: "Men Custom T-shirt", price: "Rs. 1099", color: "orange", sizes: ["XS", "S", "M", "L", "XL"] },
  { id: 96, img: tshirt96, brand: "CULT", name: "Men Personalized T-shirt", price: "Rs. 999", color: "pink", sizes: ["M", "L", "XL"] },
  { id: 97, img: tshirt97, brand: "CULT", name: "Men Monogram T-shirt", price: "Rs. 1199", color: "purple", sizes: ["L", "XL", "XXL"] },
  { id: 98, img: tshirt98, brand: "CULT", name: "Men Embroidered T-shirt", price: "Rs. 1099", color: "brown", sizes: ["S", "M", "L", "XL"] },
  { id: 99, img: tshirt99, brand: "CULT", name: "Men Applique T-shirt", price: "Rs. 999", color: "black", sizes: ["M", "L", "XL", "XXL"] },
  { id: 100, img: tshirt100, brand: "CULT", name: "Men Patchwork T-shirt", price: "Rs. 1149", color: "white", sizes: ["S", "M", "L", "XL", "XXL"] }
];


const kurtas = [
   {id:1, img: kurta1, brand: 'KALINI' , name: 'Printed fit and flare dress', color: 'blue', sizes: ['S', 'M', 'L'], price: "Rs. 478" },
   {id:2, img: kurta2, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'red', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:3, img: kurta3, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'green', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:4, img: kurta4, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'yellow', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:5, img: kurta5, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'black', sizes: ['S', 'M', 'L', 'XL'], price: "Rs. 478", extraImages: [k_5_1, k_5_2, k_5_3, k_5_4, k_5_5]},
   {id:6, img: kurta6, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'white', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:7, img: kurta7, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'red', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:8, img: kurta8, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'red', sizes: ['S', 'M', 'XXL'], price: "Rs. 478"},
   {id:9, img: kurta9, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'black', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:10, img: kurta10, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'white', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:11, img: kurta11, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'black', sizes: ['S', 'M', 'L'], price: "Rs. 478"},
   {id:12, img: kurta12, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'white', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:13, img: kurta13, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'white', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:14, img: kurta14, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'white', sizes: ['S', 'M'], price: "Rs. 478"},
   {id:15, img: kurta15, brand: 'KALINI', name: 'Printed fit and flare dress', color: 'white', sizes: ['S', 'M'], price: "Rs. 478"},
];


  const countries = [
    "All Countries",
    "Bangladesh",
    "China",
    "India",
    "Turkey",
    "Vietnam"
  ];



  const mainSizes = ["S", "M", "L", "XL", "XXL"];



const Mentshirt = () => {
  const {pageContents} = useParams();
  const navigate = useNavigate();

  // Color filter: tracks if color search input is focused
  const [ifocus, setIfocus] = useState(false);
  // Color filter: toggles between showing "COLOR" label or search input
  const [color, setColor] = useState(true);

  // Brand filter: toggles between showing "BRAND" label or search input
  const [brand, setBrand] = useState(true);
  // Brand filter: tracks if brand search input is focused
  const [bfocus, setBfocus] = useState(false);

  // Price filter: stores the current price range slider value (max price)
  const [price, setPrice] = useState(10100);

  // Filter panel: tracks which filter dropdown is currently open (bundles/country/size/null)
  const [activeFilter, setActiveFilter] = useState(null);

  // T-shirt display: controls showing all tshirts (when true, shows currentItems)
  const [currenti, setCurrenti] = useState(true);
  // to render images recieved from backend
  const [tshirtimg, setTshirtimg] = useState();
  const [originalTshirts, setOriginalTshirts] = useState();
  // T-shirt display: controls showing HRX filtered tshirts (when HRX checkbox is checked)
  const [hrxi, setHrxi] = useState(false);
  // T-shirt display: stores the filtered array of HRX tshirts
  const [hrxshirts, setHrxshirts] = useState([]);

  // Sort dropdown: controls the recommended dropdown visibility on hover
  const [recdropdown, setrecdropdown] = useState(false);
  // Sort dropdown: stores the currently selected sort option text
  const [btnvalue, setBtnvalue] = useState('Recommended');

  // state to store color data
    // const [colord, setColord] = useState('');

  // Pagination: tracks the current page number
  const [currentPage, setCurrentPage] = useState(1);

  // Size filter: stores selected sizes for filtering
  const [selectedSizes, setSelectedSizes] = useState([]);

  const handleSizeFilter = (size) => {
    setSelectedSizes(prev => {
      if (prev.includes(size)) {
        return prev.filter(s => s !== size);
      }
      return [...prev, size];
    });
  };

  useEffect(() => {
    const fetchBySize = async () => {
      if (selectedSizes.length > 0) {
        // setUploading(true);
        try {
          const apiEndpoint = pageContents === 'womenkurtas' 
      ? `${API_URL}/get-kurtas-by-size`
      : `${API_URL}/get-tshirts-by-size`;
          
          const response = await axios.post(apiEndpoint, { sizes: selectedSizes });
          if (response.data.success && response.data.tshirtData) {
            setTshirtimg(response.data.tshirtData);
          }
        } catch (e) {
          console.error("Error fetching sizes:", e);
        }
        // setUploading(false);
      } else {
        setTshirtimg(originalTshirts);
        setCurrenti(true);
      }
    };
    fetchBySize();
  }, [selectedSizes, pageContents]);

     const toggleFilter = (filter) => {
      setActiveFilter(activeFilter === filter ? null : filter);
    };

    const togglerec = () => {
      setrecdropdown(!recdropdown);
    };

  // code to upload all men tshirt images
 
  // const [uploading, setUploading] = useState(false);
  // const [loading, setLoading] = useState(true);

  const uploadAndFetchTshirts = async () => {
    // setUploading(true);
    // setLoading(true);
    try {
      const uploadedImages = [];
      
      for (const tshirt of tshirts) {
        try {
          const response = await fetch(tshirt.img);
          if (!response.ok) {
            console.log(`${tshirt.name} is not found`);
            continue;
          }

          const blob = await response.blob();
          const formdata = new FormData();
          formdata.append('image', blob, `${tshirt.name}.png`);
          formdata.append('id', tshirt.id);
          formdata.append('name', tshirt.name);
          formdata.append('brand', tshirt.brand);
          formdata.append('price', tshirt.price);
          formdata.append('color', tshirt.color);
          formdata.append('sizes', tshirt.sizes.join(','));

            const uploadResponse = await axios.post(`${API_URL}/upload-men-tshirts`, formdata, {
            headers: { "Content-type": "multipart/form-data" }
          });

          if (uploadResponse.data.success && uploadResponse.data.imageData) {
            uploadedImages.push(uploadResponse.data.imageData);
          }

          if (tshirt.extraImages && tshirt.extraImages.length > 0) {
            const formData = new FormData();
            formData.append('tshirt_id', tshirt.id);
            for (const extraImg of tshirt.extraImages) {
              const imgResponse = await fetch(extraImg);
              const imgBlob = await imgResponse.blob();
              const imgName = extraImg.split('/').pop();
              formData.append('images', imgBlob, imgName);
            }
            await axios.post(`${API_URL}/save-tshirt-images`, formData, {
              headers: { "Content-Type": "multipart/form-data" }
            });
          }
        } catch (e) {
          console.warn(`Error uploading ${tshirt.name}:`, e);
        }
      }

      setTshirtimg(uploadedImages);
      setOriginalTshirts(uploadedImages);
    } catch (e) {
      console.error('Error uploading men images:', e);
    }
    // setUploading(false);
    // setLoading(false);
  };

  const uploadAndFetchkurtas = async() => {
    // setUploading(true);
    // setLoading(true);
      try{
        const uploadedkurtas = [];
        for(let kurta of kurtas) {
          try{
           const response =  await fetch(kurta.img);
           if(!response.ok) {
            console.error(`${kurta.name} is not found`);
            continue;
           }

          const blob = await response.blob();
          const formdata = new FormData();
          formdata.append('image', blob, `${kurta.name}-${kurta.id}.png`);
          formdata.append('id', kurta.id);
          formdata.append('name', kurta.name);
          formdata.append('brand', kurta.brand);
          formdata.append('price', kurta.price);
          formdata.append('color', kurta.color);
          formdata.append('sizes', kurta.sizes.join(','));

          const uploadedresponse = await axios.post(`${API_URL}/upload-kurta-images`, formdata, 
            {
              headers: {"Content-Type": "multipart/form-data"}
            }
          )

          if(uploadedresponse.data.success && uploadedresponse.data.imagedata) {
            uploadedkurtas.push(uploadedresponse.data.imagedata);
          }

          if(kurta.extraImages && kurta.extraImages.length > 0) {
            const extraFormdata = new FormData();
            extraFormdata.append('kurta_id', kurta.id);
            for(let extraimg of kurta.extraImages) {
                 const extraResponse = await fetch(extraimg);
                 if(!extraResponse.ok) {
                  console.error(`image not found`);
                 }
                const extraBlob = await extraResponse.blob();
                const imgName = extraimg.split('/').pop();
                extraFormdata.append('images', extraBlob, imgName);
            };
            await axios.post(`${API_URL}/save-kurta-images`, extraFormdata, {
              headers: { "Content-Type": "multipart/form-data" }
            });
          }
          } catch(e) {
            console.error(`Error uploading ${kurta.name}:`, e);
          }
        }
        setTshirtimg(uploadedkurtas);
        setOriginalTshirts(uploadedkurtas);
      } catch(err) {
        console.error('Error uploading kurtas images:', err);
      }
      // setUploading(false);
      // setLoading(false);

  };

  useEffect(() => {
    if(pageContents === 'mentshirts'){
      uploadAndFetchTshirts();
    } else if(pageContents === 'womenkurtas') {
      uploadAndFetchkurtas();
    }
  }, [pageContents]);

  
   const handleColor = async (str) => {
  // setUploading(true);

  try {
    const apiEndpoint = pageContents === 'womenkurtas' 
      ? `${API_URL}/get-kurtas-by-color` 
      : `${API_URL}/get-tshirts-by-color`;

    const response = await axios.post(apiEndpoint,
      { color: str },
      { headers: { "Content-Type": "application/json" } }
    );

    if (response.data.success && response.data.tshirtData) {
      setTshirtimg(response.data.tshirtData);
    }
  } catch (e) {
    console.error(`error fetching color: ${str}`, e);
  }
  // setUploading(false);
};

/*
       if(loading) {
         return (
          <div>{uploading ? 'uploading...':'loading...'}</div>
         );
    }
*/


        const itemsPerPage = 50;

   // Calculate indices
   const indexOfLastItem = currentPage * itemsPerPage;
   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
   const currentItems = tshirtimg ? tshirtimg.slice(indexOfFirstItem, indexOfLastItem) : [];

   // Change page
   const paginate = (pageNumber) => setCurrentPage(pageNumber);

   const totalPages = tshirtimg ? Math.ceil(tshirtimg.length / itemsPerPage) : 0;

   const handlehrx = (tshirts, str) => {
    let filtered = [];
    tshirts.map((shirt) => {
        if (shirt.brand.toUpperCase() === str.toUpperCase()) {
          filtered.push(shirt);
        }
    });
    setHrxshirts(filtered);
   };
    
   const cardClick = (id) => {
      navigate(`/tshirt/${id}?type=${pageContents === 'womenkurtas' ? 'kurta' : 'tshirt'}`);
  };


  return (
    <div className='tshirt-main'>
        
      <div className={`top-section ${activeFilter ? "filter-open" : ""}`}>
        <p>Home/cloting/<strong>Men-T-Shirts</strong></p>
        <p><strong>Men T-shirts</strong></p>

        <div className="top-row">
          <h6>FILTERS</h6>

          <div className="bundle">
            <button className="btn" onClick={() => toggleFilter("bundles")}>
              Bundles
            </button>

            <button className="btn" onClick={() => toggleFilter("country")}>
              Country of Origin
            </button>

            <button className="btn" onClick={() => toggleFilter("size")}>
              Size
            </button>
            
          </div>
       
          <Dropdown
          isOpen={recdropdown}
          toggle={togglerec}
          onMouseEnter={() => setrecdropdown(true)}
          onMouseLeave={() => setrecdropdown(false)}
          direction='down'
          className='rec-dropdown'
          >
             
             <DropdownToggle
             tag="button"
             data-toggle='dropdown'
             aria-expanded={recdropdown}
             className='btn-toggle'
             >
                  <button className='rec-btn'> <span>Sort by:</span>  {btnvalue}</button>
             </DropdownToggle>

             <DropdownMenu className='rec-menu-dropdown'>
              
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('Recommended')} >
                 Recommended
              </DropdownItem>
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('What\'s New')}>
                 What's New
              </DropdownItem>
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('Popularity')}>
                 Popularity
              </DropdownItem>
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('Better Discount')}>
                 Better Discount
              </DropdownItem>
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('Price: High to Low')}>
                 Price: High to Low
              </DropdownItem>
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('Price: Low to High')}>
                 Price: Low to High
              </DropdownItem>
              <DropdownItem className='rec-items' onClick={() => setBtnvalue('Customer Rating')}>
                 Customer Rating
              </DropdownItem>


             </DropdownMenu>

             

          </Dropdown>
          
        </div>
        
      </div>


   <div className='content-section'>
      <div className='side-filter'>
        <div className='side-category'>
          <strong className='c-title'>CATEGORIES</strong>
          <label><input className='c-inp' type='checkbox'/>Tshirts</label>
          <label><input className='c-inp' type='checkbox'/>Lounge Tshirts</label>
        </div>

        <div className='side-brand'>
          <div className='s-timg'>
            { brand && <div> <strong className='b-title'>BRAND</strong>
            <span className='s-icon' onClick={() => {setBfocus(true); setBrand(false)}}><IoMdSearch /></span></div>}

            {bfocus && <div><input className='b-inp' type='text' placeholder='Search for Brand'/>  <span className='close' onClick={()=> {setBfocus(false); setBrand(true)}}><MdClose /></span></div>}
          </div>
          

          <label><input className='c-inp' type='checkbox'/>WOOSTRO</label>
          <label><input className='c-inp' type='checkbox'/>Moda Rapido(7100)</label>
          <label><input className='c-inp' type='checkbox'/>SZN(5095)</label>
          <label><input className='c-inp' type='checkbox'/>Seekbuylove(5067)r</label>
          <label><input className='c-inp' type='checkbox'/>Roadster(4452)</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => { if (e.target.checked) { handlehrx(tshirts, "HRX by Hrithik Roshan"); setHrxi(true); setCurrenti(false); } else { setHrxi(false); setCurrenti(true); } }}/>HRX by Hrithik Roshan</label>
          <label><input className='c-inp' type='checkbox'/>Friskers</label>
          <label><input className='c-inp' type='checkbox'/>Tommy Hilfiger</label>
        </div>
        <div className='side-price'>
           <strong>PRICE</strong>

             <input
                 type="range"
                 min="100"
                 max="10000"
                 value={price}
                 onChange={(e) => setPrice(e.target.value)}
                 className="price-slider"
                />

            <div className="price-range">
                  ₹100 - ₹{price}+
            </div>
         </div>
         <div className='side-colors'>
            <div className='s-cimg'>
              {color && <div><strong>COLOR</strong>
                <span className='search' onClick={()=> {setIfocus(true); setColor(false)}}><IoMdSearch /></span></div>}
                

                {ifocus && <div><input className='c-inp' type='text' placeholder='Search for Color'/><span className='close' onClick={()=> {setIfocus(false); setColor(true)}}><MdClose /></span>   </div>}
            </div>


         
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('black')}} }/>Black</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('white')} }}/>White</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('blue')} }}/>Blue</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('navy blue')} }}/>Navy Blue</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('green')} }}/>Green</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('grey')} }}/>Grey</label>
          <label><input className='c-inp' type='checkbox' onChange={(e) => {if(e.target.checked){handleColor('red')} }}/>Red</label>

         </div>
         <div className='side-discount'>
            <strong>DISCOUNT RANGE</strong>)

            <label><input className='c-inp'type='radio'/>10% and above</label>
            <label><input className='c-inp' type='radio'/>20% and above</label>
            <label><input className='c-inp' type='radio'/>30% and above</label>
            <label><input className='c-inp' type='radio'/>40% and above</label>
            <label><input className='c-inp' type='radio'/>50% and above</label>
            <label><input className='c-inp' type='radio'/>60% and above</label>
            <label><input className='c-inp' type='radio'/>70% and above</label>
            <label><input className='c-inp' type='radio'/>80% and above</label>
            <label><input className='c-inp' type='radio'/>90% and above</label>
         </div>

      </div>


  <div className='right-section'>
   <div
          className={`filter-panel ${
            activeFilter ? "panel-open" : ""
          }`}
        >
          {activeFilter === "bundles" && (
            <div className="filter-row">
              <label>
                <input type="checkbox" /> Bundles
              </label>
              <label>
                <input type="checkbox" /> Singles
              </label>
            </div>
          )}

          {activeFilter === "country" && (
            <div className="filter-column">
              {countries.map((c, i) => (
                <label key={i}>
                  <input type="checkbox" /> {c}
                </label>
              ))}
            </div>
          )}

          {activeFilter === "size" && (
            <div className="filter-size">
              {mainSizes.map((s, i) => (
                <label key={i}>
                  <input 
                    type="checkbox" 
                    checked={selectedSizes.includes(s)}
                    onChange={() => handleSizeFilter(s)}
                  /> {s}
                </label>
              ))}
            </div>
          )}
        </div>

         <div className='mentshirt-container' style={{ marginTop: activeFilter ? '0px' : '0', transition: 'margin-top 0.3s ease-in-out' }}>
      <div className='tshirt-grid'>
        {selectedSizes.length > 0 && tshirtimg && tshirtimg.map((tshirt) => (
          <Card 
            key={tshirt.id || tshirt.name}
            id={tshirt.id}
            img={tshirt.url || tshirt.img}
            brand={tshirt.brand}
            name={tshirt.name}
            price={tshirt.price}
            onClick={cardClick}
          />
        ))}

        {currenti && !selectedSizes.length && currentItems.map((tshirt) => (
          <Card 
            key={tshirt.id || tshirt.name}
            id={tshirt.id}
            img={tshirt.url || tshirt.img}
            brand={tshirt.brand}
            name={tshirt.name}
            price={tshirt.price}
            onClick={cardClick}
          />
        ))}

        {hrxi && hrxshirts.map((tshirt) => (
         <Card 
            key={tshirt.id || tshirt.name}
            id={tshirt.id}
            img={tshirt.url || tshirt.img}
            brand={tshirt.brand}
            name={tshirt.name}
            price={tshirt.price}
            onClick={cardClick}
          />
        ))}


      </div>
      
      {/* Pagination Controls */}
      <div className="pagination" style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', gap: '10px' }}>
        <button 
          onClick={() => paginate(currentPage - 1)} 
          disabled={currentPage === 1}
          style={{ padding: '8px 16px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button 
            key={i + 1} 
            onClick={() => paginate(i + 1)}
            style={{ 
              padding: '8px 16px', 
              cursor: 'pointer',
              fontWeight: currentPage === i + 1 ? 'bold' : 'normal',
              backgroundColor: currentPage === i + 1 ? '#ddd' : 'transparent',
              border: '1px solid #ccc'
            }}
          >
            {i + 1} 
          </button>
        ))}

        <button 
          onClick={() => paginate(currentPage + 1)} 
          disabled={currentPage === totalPages}
          style={{ padding: '8px 16px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
        >
          Next
        </button>
      </div>

    </div>


   </div>

  </div>


  <div className='mentshirt-footer'>
    <div className='left-f'>
       <h4 className='left-title'>buy Men T-shirts</h4>
       <h5 className='left-t2'>STYLING THE T-SHIRT FOR MEN</h5>

       <p>
        T-shirts are without a doubt every mans favourite garment. They are versatile, stylish and can be worn in a million different ways. In fact, there are so many varieties when it comes to t-shirts for men that it could be difficult to settle on a particular kind while shopping. A t-shirt can be styled even with shirts for men to create fun ensembles that are semi-formal or smart casual. There is a t-shirt for men that can complement any kind of lowers that you might have in mind, be it track pants, lounge shorts or innerwear.
       </p>
       <p>
        You can also select and style a t-shirt for men according to the season and occasion, which means that the same garment could be used to create completely different looks entirely depending on the scenario and weather. However, to be able to do this successfully, you must first have an understanding of styling t-shirts and your personal preference; this includes how you would like to project yourself. Read on to find out more.
       </p>

       <h5 className='left-t2'>STYLING A T-SHIRT FOR MEN</h5>
       <p>
        We have covered the basics and thrown in a couple of tricks to style a t-shirt for men in the best way, so read on and take notes.
        </p>  
        <p>Colours</p>

        <p>
          When it comes to a t-shirt for men, there are a few colours which are essential in any wardrobe. These are the most basic colours which will set the tone for your collection; they are white, black, navy blue and grey. Apart from this, you can also add on dark shades of maroon, green and brown to mix and match with your joggers or tracksuits.
        </p>

        <h5 className='left-t2'>Fits</h5>
        <p> 
          Generally speaking, the fits of t-shirts for men range from long-line, regular, slim, fitted and loose. There is no set rule in particular when it comes to choosing one over the other. Having said that, you must take time to know what works best with your body type and fashion sensibilities. For instance, a fitted t-shirt for men would flatter a fit physique or can work to be an inner layer, for a winter look.
        </p>
        <h5 className='left-t2'>Necklines</h5>
        <p>
          The three most common necklines are crew, scoop and V-neck but there are combinations and variations of these too. You are likely to notice that the crew neckline is the most versatile style and is worn widely. To start off your collection, you can work with an understanding of the above-mentioned options and choose accordingly.
        </p>
      

    </div>
    <div className='right-f'>
      <h5>MEN T-SHIRT PRICE LIST</h5>

      <div className='right-c'>
        <div className='left-content'>
        
          <p>Men T-shirts</p>	
          <p>Pepe Jeans Men Crew Neck Relaxed Fit Lounge Tshirt	</p>
          <p>Levis Men Soft Pure Cotton Round Neck Half Sleeve Tshirt</p>
          <p>U.S. Polo Assn. Embroidered Logo V-Neck Cotton Lounge T-shirts</p>
          <p>Lux Cozi Polo Collar Lounge Tshirts	</p>
          <p>U.S. Polo Assn. Men Pure Cotton Lounge T-Shirt	</p>
          <p>NOBERO Graphic Printed Oversized T-shirt	</p>
          <p>Pepe Jeans Men Crew Neck Relaxed Fit Lounge Tshirt</p>
          <p>glitchez Men Typography Printed Polo Collar Cotton Oversized T-shirt	</p>
          <p>The Roadster Lifestyle Co. Men Printed Pure Cotton Relaxed Fit T-shirt	</p>
         <p>R.Code by The Roadster Life Co. Men Brand Logo Polo Collar T-shirt</p>
      </div>


      <div className='right-content'>
          <p>PRICE (RS)</p>
          <p>Rs. 535</p>
          <p>Rs. 611</p>
          <p>Rs. 664</p>
          <p>Rs. 335</p>
          <p>Rs. 664</p>
          <p>Rs. 499</p>
          <p>Rs. 535</p>
          <p>Rs. 459</p>
          <p>Rs. 314</p>
          <p>Rs. 423</p>
      </div>

      </div>
      
    </div>
  </div>


   
      

    </div>
    
  )
}

export default Mentshirt
