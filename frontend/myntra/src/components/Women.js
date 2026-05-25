import React, { useState, useEffect } from 'react';
import { Carousel, CarouselItem, CarouselIndicators } from 'reactstrap';
import axios from 'axios';
import '../styles/women.scss';
import { useNavigate } from 'react-router-dom';
import { API_URL, BACKEND_URL } from '../config/api';

import w_c_1 from '../assets/w-c-1.webp';
import w_c_2 from '../assets/w-c-2.webp';
import w_c_3 from '../assets/w-c-3.webp';
import w_c_4 from '../assets/w-c-4.webp';
import w_c_5 from '../assets/w-c-5.webp';
import w_c_6 from '../assets/w-c-6.webp';
import w_c_7 from '../assets/w-c-7.webp';
import w_c_8 from '../assets/w-c-8.webp';
import w_c_9 from '../assets/w-c-9.webp';
import w_c_10 from '../assets/w-c-10.webp';
import w_c_11 from '../assets/w-c-11.webp';

import w_bd_1_1 from '../assets/w-bd-1-1.webp';
import w_bd_2_1 from '../assets/w-bd-2-1.webp';
import w_bd_3_1 from '../assets/w-bd-3-1.webp';
import w_bd_4_1 from '../assets/w-bd-4-1.webp';
import w_bd_5_1 from '../assets/w-bd-5-1.webp';
import w_bd_1_2 from '../assets/w-bd-1-2.webp';
import w_bd_2_2 from '../assets/w-bd-2-2.webp';
import w_bd_3_2 from '../assets/w-bd-3-2.webp';
import w_bd_4_2 from '../assets/w-bd-4-2.webp';
import w_bd_5_2 from '../assets/w-bd-5-2.webp';

import w_tia_1 from '../assets/w-tia-1.webp';
import w_tia_2 from '../assets/w-tia-2.webp';
import w_tia_3 from '../assets/w-tia-3.webp';
import w_tia_4 from '../assets/w-tia-4.webp';
import w_tia_5 from '../assets/w-tia-5.webp';

import w_tif_1 from '../assets/w-tif-1.webp';
import w_tif_2 from '../assets/w-tif-2.webp';
import w_tif_3 from '../assets/w-tif-3.webp';
import w_tif_4 from '../assets/w-tif-4.webp';
import w_tif_5 from '../assets/w-tif-5.webp';

import w_tis_1 from '../assets/w-tis-1.webp';
import w_tis_2 from '../assets/w-tis-2.webp';
import w_tis_3 from '../assets/w-tis-3.webp';
import w_tis_4 from '../assets/w-tis-4.webp';
import w_tis_5 from '../assets/w-tis-5.webp';

import w_tii_2 from '../assets/w-tii-2.webp';
import w_tii_3 from '../assets/w-tii-3.webp';
import w_tii_4 from '../assets/w-tii-4.webp';
import w_tii_5 from '../assets/w-tii-5.webp';
import w_tii_1 from '../assets/w-tii-1.webp';

import w_tiw_1 from '../assets/w-tiw-1.webp';
import w_tiw_2 from '../assets/w-tiw-2.webp';
import w_tiw_3 from '../assets/w-tiw-3.webp';
import w_tiw_4 from '../assets/w-tiw-4.webp';
import w_tiw_5 from '../assets/w-tiw-5.webp';

import w_etb_1 from '../assets/w-etb-1.webp';
import w_etb_2 from '../assets/w-etb-2.webp';
import w_etb_3 from '../assets/w-etb-3.webp';
import w_etb_4 from '../assets/w-etb-4.webp';
import w_etb_5 from '../assets/w-etb-5.webp';

import w_ctb_1 from '../assets/w-ctb-1.webp';
import w_ctb_2 from '../assets/w-ctb-2.webp';
import w_ctb_3 from '../assets/w-ctb-3.webp';
import w_ctb_4 from '../assets/w-ctb-4.webp';
import w_ctb_5 from '../assets/w-ctb-5.webp';
import w_ctb_6 from '../assets/w-ctb-6.webp';

const womenImages = {
  carousel: [
    { name: 'w-c-1.webp', src: w_c_1 },
    { name: 'w-c-2.webp', src: w_c_2 },
    { name: 'w-c-3.webp', src: w_c_3 },
    { name: 'w-c-4.webp', src: w_c_4 },
    { name: 'w-c-5.webp', src: w_c_5 },
    { name: 'w-c-6.webp', src: w_c_6 },
    { name: 'w-c-7.webp', src: w_c_7 },
    { name: 'w-c-8.webp', src: w_c_8 },
    { name: 'w-c-9.webp', src: w_c_9 },
    { name: 'w-c-10.webp', src: w_c_10 },
    { name: 'w-c-11.webp', src: w_c_11 }
  ],
  biggestdeals: [
    { name: 'w-bd-1-1.webp', src: w_bd_1_1 },
    { name: 'w-bd-2-1.webp', src: w_bd_2_1 },
    { name: 'w-bd-3-1.webp', src: w_bd_3_1 },
    { name: 'w-bd-4-1.webp', src: w_bd_4_1 },
    { name: 'w-bd-5-1.webp', src: w_bd_5_1 },
    { name: 'w-bd-1-2.webp', src: w_bd_1_2 },
    { name: 'w-bd-2-2.webp', src: w_bd_2_2 },
    { name: 'w-bd-3-2.webp', src: w_bd_3_2 },
    { name: 'w-bd-4-2.webp', src: w_bd_4_2 },
    { name: 'w-bd-5-2.webp', src: w_bd_5_2 }
  ],
  tia: [
    { name: 'w-tia-1.webp', src: w_tia_1 },
    { name: 'w-tia-2.webp', src: w_tia_2 },
    { name: 'w-tia-3.webp', src: w_tia_3 },
    { name: 'w-tia-4.webp', src: w_tia_4 },
    { name: 'w-tia-5.webp', src: w_tia_5 }
  ],
  tif: [
    { name: 'w-tif-1.webp', src: w_tif_1 },
    { name: 'w-tif-2.webp', src: w_tif_2 },
    { name: 'w-tif-3.webp', src: w_tif_3 },
    { name: 'w-tif-4.webp', src: w_tif_4 },
    { name: 'w-tif-5.webp', src: w_tif_5 }
  ],
  tis: [
    { name: 'w-tis-1.webp', src: w_tis_1 },
    { name: 'w-tis-2.webp', src: w_tis_2 },
    { name: 'w-tis-3.webp', src: w_tis_3 },
    { name: 'w-tis-4.webp', src: w_tis_4 },
    { name: 'w-tis-5.webp', src: w_tis_5 }
  ],
  tii: [
    { name: 'w-tii-1.webp', src: w_tii_1 },
    { name: 'w-tii-2.webp', src: w_tii_2 },
    { name: 'w-tii-3.webp', src: w_tii_3 },
    { name: 'w-tii-4.webp', src: w_tii_4 },
    { name: 'w-tii-5.webp', src: w_tii_5 }
  ],
  tiw: [
    { name: 'w-tiw-1.webp', src: w_tiw_1 },
    { name: 'w-tiw-2.webp', src: w_tiw_2 },
    { name: 'w-tiw-3.webp', src: w_tiw_3 },
    { name: 'w-tiw-4.webp', src: w_tiw_4 },
    { name: 'w-tiw-5.webp', src: w_tiw_5 }
  ],
  etb: [
    { name: 'w-etb-1.webp', src: w_etb_1 },
    { name: 'w-etb-2.webp', src: w_etb_2 },
    { name: 'w-etb-3.webp', src: w_etb_3 },
    { name: 'w-etb-4.webp', src: w_etb_4 },
    { name: 'w-etb-5.webp', src: w_etb_5 }
  ],
  ctb: [
    { name: 'w-ctb-1.webp', src: w_ctb_1 },
    { name: 'w-ctb-2.webp', src: w_ctb_2 },
    { name: 'w-ctb-3.webp', src: w_ctb_3 },
    { name: 'w-ctb-4.webp', src: w_ctb_4 },
    { name: 'w-ctb-5.webp', src: w_ctb_5 },
    { name: 'w-ctb-6.webp', src: w_ctb_6 }
  ]
};

const Women = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState({
    carousel: [],
    biggestdeals: [],
    tia: [],
    tif: [],
    tis: [],
    tii: [],
    tiw: [],
    etb: [],
    ctb: []
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const syncWomenImages = async () => {
    setUploading(true);
    try {
      const formData = new FormData();
      let hasFiles = false;

      // We can try to attach images just in case they aren't on the backend yet
      for (const [category, imageItems] of Object.entries(womenImages)) {
        for (const item of imageItems) {
          try {
            const response = await fetch(item.src);
            if (response.ok) {
              const blob = await response.blob();
              formData.append(category, blob, item.name);
              hasFiles = true;
            }
          } catch (err) {
            console.warn(`Could not fetch ${item.name} for upload:`, err);
          }
        }
      }

      // Call our new single API which uploads and returns the latest data
      const response = await axios.post(`${API_URL}/sync-women-images`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.success && response.data.data.length > 0) {
        const imageData = response.data.data;
        const categorizedImages = {
          carousel: [...new Map(imageData.filter(img => img.category === 'carousel').map(img => [img.image_url, img])).values()],
          biggestdeals: [...new Map(imageData.filter(img => img.category === 'biggestdeals').map(img => [img.image_url, img])).values()].sort((a, b) => a.image_url.localeCompare(b.image_url)),
          tia: [...new Map(imageData.filter(img => img.category === 'tia').map(img => [img.image_url, img])).values()],
          tif: [...new Map(imageData.filter(img => img.category === 'tif').map(img => [img.image_url, img])).values()],
          tis: [...new Map(imageData.filter(img => img.category === 'tis').map(img => [img.image_url, img])).values()],
          tii: [...new Map(imageData.filter(img => img.category === 'tii').map(img => [img.image_url, img])).values()],
          tiw: [...new Map(imageData.filter(img => img.category === 'tiw').map(img => [img.image_url, img])).values()],
          etb: [...new Map(imageData.filter(img => img.category === 'etb').map(img => [img.image_url, img])).values()],
          ctb: [...new Map(imageData.filter(img => img.category === 'ctb').map(img => [img.image_url, img])).values()]
        };
        setImages(categorizedImages);
      }
    } catch (err) {
      console.error('Error syncing women images:', err);
    }
    setUploading(false);
  };

  useEffect(() => {
    const init = async () => {
      await syncWomenImages();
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
    return <div className="women-container">{uploading ? 'Uploading images...' : 'Loading...'}</div>;
  }

  const baseUrl = BACKEND_URL;

  const carouselItems = images.carousel.map((item, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setAnimating(true)}
      onExited={() => setAnimating(false)}
    >
      <img
        src={`${baseUrl}${item.image_url}`}
        alt={item.alt_text || `Slide ${index + 1}`}
        className="women-carousel-img"
      />
    </CarouselItem>
  ));

  return (
    <div className="women-container">
      <div className="women-carousel">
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
              images.biggestdeals.slice(0, 2),
              images.biggestdeals.slice(2, 4),
              images.biggestdeals.slice(4, 6),
              images.biggestdeals.slice(6, 8),
              images.biggestdeals.slice(8, 10)
            ];
            return columns.map((col, i) => (
              <div className='bd-column' key={i}>
                {col.map((img, j) => (
                  <img
                    key={j}
                    src={`${baseUrl}${img?.image_url}`}
                    alt={`w-bd-${i}-${j}`}
                    onClick={() => j === 0 && i === 0 && navigate('./biba')}
                  />
                ))}
              </div>
            ));
          })()}
        </div>
      </div>

      <div className='ctb'>
        <h3>CATEGORIES TO BAG</h3>
        <div className='ctb-row'>
          {images.ctb.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`ctb-${index}`}
              className='ctb-img'
              onClick={index === 0 ? () => navigate('/women-kurtas/womenkurtas') : undefined}
            />
          ))}
        </div>
      </div>

      <div className='etb'>
        <h3 className='etb-title'>Explore Top Brands</h3>
        <div className='etb-row'>
          {images.etb.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`etb-${index}`}
              className='etb-img'
            />
          ))}
        </div>
      </div>

      <div className='tiw'>
        <h3 className='tiw-title'>Trending In Western Wear</h3>
        <div className='tiw-row'>
          {images.tiw.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`tiw-${index}`}
              className='tiw-img'
            />
          ))}
        </div>
      </div>

      <div className='tii'>
        <h3 className='tii-title'>Trending In Indian Wear</h3>
        <div className='tii-row'>
          {images.tii.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`tii-${index}`}
              className='tii-img'
            />
          ))}
        </div>
      </div>

      <div className='tis'>
        <h3 className='tis-title'>Trending In Sports Wear</h3>
        <div className='tis-row'>
          {images.tis.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`tis-${index}`}
              className='tis-img'
            />
          ))}
        </div>
      </div>

      <div className='tif'>
        <h3 className='tif-title'>Trending In Footwear</h3>
        <div className='tif-row'>
          {images.tif.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`tif-${index}`}
              className='tif-img'
            />
          ))}
        </div>
      </div>

      <div className='tia'>
        <h3 className='tia-title'>Trending In Accessories</h3>
        <div className='tia-row'>
          {images.tia.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}${img.image_url}`}
              alt={`tia-${index}`}
              className='tia-img'
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Women;
