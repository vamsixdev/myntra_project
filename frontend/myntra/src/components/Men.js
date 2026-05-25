import React, { useState, useEffect } from 'react';
import { Carousel, CarouselItem, CarouselIndicators } from 'reactstrap';
import axios from 'axios';
import '../styles/men.scss';
import { useNavigate } from 'react-router-dom';
import { API_URL, BACKEND_URL } from '../config/api';

import mC1 from '../assets/m-c-1.webp';
import mC2 from '../assets/m-c-2.webp';
import mC3 from '../assets/m-c-3.webp';
import mC4 from '../assets/m-c-4.webp';
import mC5 from '../assets/m-c-5.webp';
import mC6 from '../assets/m-c-6.webp';

import mBd11 from '../assets/m-bd-1-1.webp';
import mBd12 from '../assets/m-bd-1-2.webp';
import mBd21 from '../assets/m-bd-2-1.webp';
import mBd22 from '../assets/m-bd-2-2.webp';
import mBd31 from '../assets/m-bd-3-1.webp';
import mBd32 from '../assets/m-bd-3-2.webp';
import mBd41 from '../assets/m-bd-4-1.webp';
import mBd42 from '../assets/m-bd-4-2.webp';

import mCtb1 from '../assets/m-ctb-1.webp';
import mCtb2 from '../assets/m-ctb-2.webp';
import mCtb3 from '../assets/m-ctb-3.webp';
import mCtb4 from '../assets/m-ctb-4.webp';
import mCtb5 from '../assets/m-ctb-5.webp';
import mCtb6 from '../assets/m-ctb-6.webp';

import mEtb1 from '../assets/m-etb-1.webp';
import mEtb2 from '../assets/m-etb-2.webp';
import mEtb3 from '../assets/m-etb-3.webp';
import mEtb4 from '../assets/m-etb-4.webp';
import mEtb5 from '../assets/m-etb-5.webp';

import mMl1 from '../assets/m-ml-1.webp';
import mMl2 from '../assets/m-ml-2.webp';
import mMl3 from '../assets/m-ml-3.webp';
import mMl4 from '../assets/m-ml-4.webp';
import mMl5 from '../assets/m-ml-5.webp';
import mMl6 from '../assets/m-ml-6.webp';

import mTii1 from '../assets/m-tii-1.webp';
import mTii2 from '../assets/m-tii-2.webp';
import mTii3 from '../assets/m-tii-3.webp';
import mTii4 from '../assets/m-tii-4.webp';
import mTii5 from '../assets/m-tii-5.webp';

import mTis1 from '../assets/m-tis-1.webp';
import mTis2 from '../assets/m-tis-2.webp';
import mTis3 from '../assets/m-tis-3.webp';
import mTis4 from '../assets/m-tis-4.webp';
import mTis5 from '../assets/m-tis-5.webp';

import mTif1 from '../assets/m-tif-1.webp';
import mTif2 from '../assets/m-tif-2.webp';
import mTif3 from '../assets/m-tif-3.webp';
import mTif4 from '../assets/m-tif-4.webp';
import mTif5 from '../assets/m-tif-5.webp';

import mTia1 from '../assets/m-tia-1.webp';
import mTia2 from '../assets/m-tia-2.webp';
import mTia3 from '../assets/m-tia-3.webp';
import mTia4 from '../assets/m-tia-4.webp';
import mTia5 from '../assets/m-tia-5.webp';

const imageCategories = {
  carousel: [
    { name: 'm-c-1.webp', src: mC1 },
    { name: 'm-c-2.webp', src: mC2 },
    { name: 'm-c-3.webp', src: mC3 },
    { name: 'm-c-4.webp', src: mC4 },
    { name: 'm-c-5.webp', src: mC5 },
    { name: 'm-c-6.webp', src: mC6 },
  ],
  biggestDeals: [
    { name: 'm-bd-1-1.webp', src: mBd11 },
    { name: 'm-bd-1-2.webp', src: mBd12 },
    { name: 'm-bd-2-1.webp', src: mBd21 },
    { name: 'm-bd-2-2.webp', src: mBd22 },
    { name: 'm-bd-3-1.webp', src: mBd31 },
    { name: 'm-bd-3-2.webp', src: mBd32 },
    { name: 'm-bd-4-1.webp', src: mBd41 },
    { name: 'm-bd-4-2.webp', src: mBd42 },
  ],
  categoriesToBag: [
    { name: 'm-ctb-1.webp', src: mCtb1 },
    { name: 'm-ctb-2.webp', src: mCtb2 },
    { name: 'm-ctb-3.webp', src: mCtb3 },
    { name: 'm-ctb-4.webp', src: mCtb4 },
    { name: 'm-ctb-5.webp', src: mCtb5 },
    { name: 'm-ctb-6.webp', src: mCtb6 },
  ],
  exploreTopBrands: [
    { name: 'm-etb-1.webp', src: mEtb1 },
    { name: 'm-etb-2.webp', src: mEtb2 },
    { name: 'm-etb-3.webp', src: mEtb3 },
    { name: 'm-etb-4.webp', src: mEtb4 },
    { name: 'm-etb-5.webp', src: mEtb5 },
  ],
  myntraLuxe: [
    { name: 'm-ml-1.webp', src: mMl1 },
    { name: 'm-ml-2.webp', src: mMl2 },
    { name: 'm-ml-3.webp', src: mMl3 },
    { name: 'm-ml-4.webp', src: mMl4 },
    { name: 'm-ml-5.webp', src: mMl5 },
    { name: 'm-ml-6.webp', src: mMl6 },
  ],
  trendingIndianWear: [
    { name: 'm-tii-1.webp', src: mTii1 },
    { name: 'm-tii-2.webp', src: mTii2 },
    { name: 'm-tii-3.webp', src: mTii3 },
    { name: 'm-tii-4.webp', src: mTii4 },
    { name: 'm-tii-5.webp', src: mTii5 },
  ],
  trendingSportsWear: [
    { name: 'm-tis-1.webp', src: mTis1 },
    { name: 'm-tis-2.webp', src: mTis2 },
    { name: 'm-tis-3.webp', src: mTis3 },
    { name: 'm-tis-4.webp', src: mTis4 },
    { name: 'm-tis-5.webp', src: mTis5 },
  ],
  trendingFootwear: [
    { name: 'm-tif-1.webp', src: mTif1 },
    { name: 'm-tif-2.webp', src: mTif2 },
    { name: 'm-tif-3.webp', src: mTif3 },
    { name: 'm-tif-4.webp', src: mTif4 },
    { name: 'm-tif-5.webp', src: mTif5 },
  ],
  trendingAccessories: [
    { name: 'm-tia-1.webp', src: mTia1 },
    { name: 'm-tia-2.webp', src: mTia2 },
    { name: 'm-tia-3.webp', src: mTia3 },
    { name: 'm-tia-4.webp', src: mTia4 },
    { name: 'm-tia-5.webp', src: mTia5 },
  ],
};

const Men = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [images, setImages] = useState({
  carousel: [],
  biggestDeals: [],
  categoriesToBag: [],
  exploreTopBrands: [],
  myntraLuxe: [],
  trendingIndianWear: [],
  trendingSportsWear: [],
  trendingFootwear: [],
  trendingAccessories: []
});

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const uploadMenImages = async () => {
    setUploading(true);
    try {
      for (const [category, imageItems] of Object.entries(imageCategories)) {
        for (const item of imageItems) {
          try {
            const response = await fetch(item.src);
            if (!response.ok) {
              console.warn(`Failed to fetch ${item.name}: ${response.status}`);
              continue;
            }

            const blob = await response.blob();
            const formData = new FormData();
            formData.append(category, blob, item.name);

            await axios.post(`${API_URL}/upload-men-images`, formData, {
              headers: { 'Content-Type': 'multipart/form-data' },
            });
          } catch (err) {
            console.warn(`Error uploading ${item.name}:`, err);
          }
        }
      }
    } catch (err) {
      console.error('Error uploading men images:', err);
    }
    setUploading(false);
  };

  const fetchMenImages = async () => {
    try {
      const allImageNames = Object.values(imageCategories).flat().map(item => item.name);
      const response = await axios.post(`${API_URL}/get-men-images`, { images: allImageNames });
      
      if (response.data.success && response.data.data.length > 0) {
        const imageData = response.data.data;
        
        const categorizedImages = {
          carousel: [...new Map(imageData.filter(img => img.category === 'carousel').map(img => [img.image_url, img])).values()],
          biggestDeals: [...new Map(imageData.filter(img => img.category === 'biggestDeals').map(img => [img.image_url, img])).values()].sort((a, b) => a.image_url.localeCompare(b.image_url)),
          categoriesToBag: [...new Map(imageData.filter(img => img.category === 'categoriesToBag').map(img => [img.image_url, img])).values()],
          exploreTopBrands: [...new Map(imageData.filter(img => img.category === 'exploreTopBrands').map(img => [img.image_url, img])).values()],
          myntraLuxe: [...new Map(imageData.filter(img => img.category === 'myntraLuxe').map(img => [img.image_url, img])).values()],
          trendingIndianWear: [...new Map(imageData.filter(img => img.category === 'trendingIndianWear').map(img => [img.image_url, img])).values()],
          trendingSportsWear: [...new Map(imageData.filter(img => img.category === 'trendingSportsWear').map(img => [img.image_url, img])).values()],
          trendingFootwear: [...new Map(imageData.filter(img => img.category === 'trendingFootwear').map(img => [img.image_url, img])).values()],
          trendingAccessories: [...new Map(imageData.filter(img => img.category === 'trendingAccessories').map(img => [img.image_url, img])).values()]
        };

        setImages(categorizedImages);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error fetching men images:', err);
      return false;
    }
  };

  useEffect(() => {
    const init = async () => {
      const hasImages = await fetchMenImages();
      if (!hasImages) {
        await uploadMenImages();
        await fetchMenImages();
      }
      setLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        images.carousel.length > 0 
          ? prevIndex === images.carousel.length - 1 ? 0 : prevIndex + 1
          : 0
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [images.carousel.length]);

  const next = () => {
    if (animating) return;
    const nextIndex = activeIndex === images.carousel.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextIndex);
  };

  const goToIndex = (newIndex) => {
    if (animating) return;
    setActiveIndex(newIndex);
  };

  if (loading) {
    return (
      <div className="men-container men-status">
        {uploading ? 'Uploading images...' : 'Loading...'}
      </div>
    );
  }

  const carouselItems = images.carousel.map((item, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setAnimating(true)}
      onExited={() => setAnimating(false)}
    >
      <img 
        src={`${BACKEND_URL}${item.image_url}`} 
        alt={item.alt_text || `Slide ${index + 1}`} 
        className="men-carousel-img" 
      />
    </CarouselItem>
  ));

  const baseUrl = BACKEND_URL;

  return (
    <div className="men-container">
      <div className="men-carousel">
        <Carousel
          activeIndex={activeIndex}
          next={next}
          previous={() => {}}
        >
          {carouselItems}
          <CarouselIndicators
            items={images.carousel}
            activeIndex={activeIndex}
            onClickHandler={goToIndex}
          />
        </Carousel>
      </div>

      <div className='biggest-deals'>
        <h3 className='bd-title'>Biggest Deals On Top Brands</h3>
        <div className='img-holder'>
          {(() => {
            const columns = [
              images.biggestDeals.slice(0, 2),
              images.biggestDeals.slice(2, 4),
              images.biggestDeals.slice(4, 6),
              images.biggestDeals.slice(6, 8)
            ];
            return columns.map((col, i) => (
              <div className='bd-column' key={i}>
                {col.map((img, j) => (
                  <img
                    key={j}
                    src={`${baseUrl}${img?.image_url}`}
                    alt={`m-bd-${i}-${j}`}
                    onClick={() => j === 0 && i === 0 && navigate('./us-polo')}
                  />
                ))}
              </div>
            ));
          })()}
        </div>
      </div>

      <div className='ctb'>
        <h3 className='ctb-title'>Categories To Bag</h3>
        <div className='ctb-row'>
          {images.categoriesToBag.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt={`ctb-${index}`} 
              className='ctb-img' 
              onClick={index === 1 ? () => navigate('/men-tshirts/mentshirts') : undefined}
            />
          ))}
        </div>
      </div>

      <div className='etb'>
        <h3 className='etb-title'>Explore Top Brands</h3>
        <div className='etb-row'>
          {images.exploreTopBrands.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt='etb-m' 
              className='etb-img' 
            />
          ))}
        </div>
      </div>

      <div className='ml'>
        <h3 className='ml-title'>Myntra Luxe</h3>
        <div className='ml-row'>
          {images.myntraLuxe.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt='ml-m' 
              className='ml-img' 
            />
          ))}
        </div>
      </div>

      <div className='tii'>
        <h3 className='tii-title'>Trending In Indian Wear</h3>
        <div className='tii-row'>
          {images.trendingIndianWear.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt='tii-m' 
              className='tii-img' 
            />
          ))}
        </div>
      </div>

      <div className='tis'>
        <h3 className='tis-title'>Trending In Sports Wear</h3>
        <div className='tis-row'>
          {images.trendingSportsWear.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt='tis-m' 
              className='tis-img' 
            />
          ))}
        </div>
      </div>

      <div className='tif'>
        <h3 className='tif-title'>Trending In Footwear</h3>
        <div className='tif-row'>
          {images.trendingFootwear.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt='tif-m' 
              className='tif-img' 
            />
          ))}
        </div>
      </div>

      <div className='tia'>
        <h3 className='tia-title'>Trending In Accessories</h3>
        <div className='tia-row'>
          {images.trendingAccessories.map((img, index) => (
            <img 
              key={index} 
              src={`${baseUrl}${img.image_url}`} 
              alt='tia-m' 
              className='tia-img' 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Men;
