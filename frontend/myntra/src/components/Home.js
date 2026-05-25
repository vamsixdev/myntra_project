
import React from 'react';
import '../styles/Home.scss';
import {
  Carousel,
  CarouselItem,
  CarouselIndicators,
} from 'reactstrap';

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import B1 from '../assets/B1.webp';

import rc1 from '../assets/B-RC -1.webp';
import rc2 from '../assets/B-RC-2.webp';
import rc3 from '../assets/B-RC-3.webp';
import rc4 from '../assets/B-RC-4.webp';

import rs_1_1 from '../assets/RS-1-1.webp';
import rs_1_2 from '../assets/RS-1-2.webp';
import rs_1_3 from '../assets/RS-1-3.webp';
import rs_1_4 from '../assets/RS-1-4.webp';
import rs_1_5 from '../assets/RS-1-5.webp';

import rs_2_1 from '../assets/RS-2-1.webp';
import rs_2_2 from '../assets/RS-2-2.webp';
import rs_2_3 from '../assets/RS-2-3.webp';
import rs_2_4 from '../assets/RS-2-4.webp';
import rs_2_5 from '../assets/RS-2-5.webp';

import rs_3_1 from '../assets/RS-3-1.webp';
import rs_3_2 from '../assets/RS-3-2.webp';
import rs_3_3 from '../assets/RS-3-3.webp';
import rs_3_4 from '../assets/RS-3-4.webp';
import rs_3_5 from '../assets/RS-3-5.webp';

import LG_1_1 from '../assets/LG-1-1.webp';
import LG_1_2 from '../assets/LG-1-2.webp';
import LG_1_3 from '../assets/LG-1-3.webp';
import LG_1_4 from '../assets/LG-1-4.webp';
import LG_1_5 from '../assets/LG-1-5.webp';
import LG_1_6 from '../assets/LG-1-6.webp';

import LG_2_1 from '../assets/LG-2-1.webp';
import LG_2_2 from '../assets/LG-2-2.webp';
import LG_2_3 from '../assets/LG-2-3.webp';
import LG_2_4 from '../assets/LG-2-4.webp';
import LG_2_5 from '../assets/LG-2-5.webp';
import LG_2_6 from '../assets/LG-2-6.webp';

import LG_3_1 from '../assets/LG-3-1.webp';
import LG_3_2 from '../assets/LG-3-2.webp';
import LG_3_3 from '../assets/LG-3-3.webp';
import LG_3_4 from '../assets/LG-3-4.webp';
import LG_3_5 from '../assets/LG-3-5.webp';
import LG_3_6 from '../assets/LG-3-6.webp';

import MW_1_1 from '../assets/MW-1-1.webp';
import MW_1_2 from '../assets/MW-1-2.webp';
import MW_1_3 from '../assets/MW-1-3.webp';
import MW_1_4 from '../assets/MW-1-4.webp';
import MW_1_5 from '../assets/MW-1-5.webp';
import MW_1_6 from '../assets/MW-1-6.webp';


import MW_2_1 from '../assets/MW-2-1.webp';
import MW_2_2 from '../assets/MW-2-2.webp';
import MW_2_3 from '../assets/MW-2-3.webp';
import MW_2_4 from '../assets/MW-2-4.webp';
import MW_2_5 from '../assets/MW-2-5.webp';
import MW_2_6 from '../assets/MW-2-6.webp';

import MW_3_1 from '../assets/MW-3-1.webp';
import MW_3_2 from '../assets/MW-3-2.webp';
import MW_3_3 from '../assets/MW-3-3.webp';
import MW_3_4 from '../assets/MW-3-4.webp';
import MW_3_5 from '../assets/MW-3-5.webp';
import MW_3_6 from '../assets/MW-3-6.webp';

import MW_4_1 from '../assets/MW-4-1.webp';
import MW_4_2 from '../assets/MW-4-2.webp';
import MW_4_3 from '../assets/MW-4-3.webp';
import MW_4_4 from '../assets/MW-4-4.webp';
import MW_4_5 from '../assets/MW-4-5.webp';
import MW_4_6 from '../assets/MW-4-6.webp';

import GG_1_1 from '../assets/GG-1-1.webp';
import GG_1_2 from '../assets/GG-1-2.webp';
import GG_1_3 from '../assets/GG-1-3.webp';
import GG_1_4 from '../assets/GG-1-4.webp';
import GG_1_5 from '../assets/GG-1-5.webp';
import GG_1_6 from '../assets/GG-1-6.webp';

import GG_2_1 from '../assets/GG-2-1.webp';
import GG_2_2 from '../assets/GG-2-2.webp';
import GG_2_3 from '../assets/GG-2-3.webp';
import GG_2_4 from '../assets/GG-2-4.webp';
import GG_2_5 from '../assets/GG-2-5.webp';
import GG_2_6 from '../assets/GG-2-6.webp';

// SBC (Shop By Category) Images - 33 images
import SBC_1_1 from '../assets/SBC-1-1.jpg';
import SBC_1_2 from '../assets/SBC-1-2.jpg';
import SBC_1_3 from '../assets/SBC-1-3.jpg';
import SBC_1_4 from '../assets/SBC-1-4.jpg';
import SBC_1_5 from '../assets/SBC-1-5.png';
import SBC_1_6 from '../assets/SBC-1-6.png';

import SBC_2_1 from '../assets/SBC-2-1.png';
import SBC_2_2 from '../assets/SBC-2-2.png';
import SBC_2_3 from '../assets/SBC-2-3.png';
import SBC_2_4 from '../assets/SBC-2-4.png';
import SBC_2_5 from '../assets/SBC-2-5.png';
import SBC_2_6 from '../assets/SBC-2-6.png';

import SBC_3_1 from '../assets/SBC-3-1.png';
import SBC_3_2 from '../assets/SBC-3-2.png';
import SBC_3_3 from '../assets/SBC-3-3.png';
import SBC_3_4 from '../assets/SBC-3-4.png';
import SBC_3_5 from '../assets/SBC-3-5.png';
import SBC_3_6 from '../assets/SBC-3-6.png';

import SBC_4_1 from '../assets/SBC-4-1.png';
import SBC_4_2 from '../assets/SBC-4-2.png';
import SBC_4_3 from '../assets/SBC-4-3.png';
import SBC_4_4 from '../assets/SBC-4-4.png';
import SBC_4_5 from '../assets/SBC-4-5.png';
import SBC_4_6 from '../assets/SBC-4-6.png';

import SBC_5_1 from '../assets/SBC-5-1.png';
import SBC_5_2 from '../assets/SBC-5-2.png';
import SBC_5_3 from '../assets/SBC-5-3.png';
import SBC_5_4 from '../assets/SBC-5-4.png';
import SBC_5_5 from '../assets/SBC-5-5.png';
import SBC_5_6 from '../assets/SBC-5-6.png';

import SBC_6_1 from '../assets/SBC-6-1.png';
import SBC_6_2 from '../assets/SBC-6-2.png';
import SBC_6_3 from '../assets/SBC-6-3.png';


const Items = [
  { src: rc1, altText: 'Slide 1', caption: '' },
  { src: rc2, altText: 'Slide 2', caption: '' },
  { src: rc3, altText: 'Slide 3', caption: '' },
  { src: rc4, altText: 'Slide 4', caption: '' }
];

const RS_items_1 = [
  { src: rs_1_1, altText: 'Slide 1', caption: '' },
  { src: rs_1_2, altText: 'Slide 1', caption: '' },
  { src: rs_1_3, altText: 'Slide 1', caption: '' },
  { src: rs_1_4, altText: 'Slide 1', caption: '' },
  { src: rs_1_5, altText: 'Slide 1', caption: '' }
]; 

const RS_items_2 = [
  { src: rs_2_1, altText: 'Slide 1', caption: '' },
  { src: rs_2_2, altText: 'Slide 1', caption: '' },
  { src: rs_2_3, altText: 'Slide 1', caption: '' },
  { src: rs_2_4, altText: 'Slide 1', caption: '' },
  { src: rs_2_5, altText: 'Slide 1', caption: '' }
];

const RS_items_3 = [
  { src: rs_3_1, altText: 'Slide 1', caption: '' },
  { src: rs_3_2, altText: 'Slide 1', caption: '' },
  { src: rs_3_3, altText: 'Slide 1', caption: '' },
  { src: rs_3_4, altText: 'Slide 1', caption: '' },
  { src: rs_3_5, altText: 'Slide 1', caption: '' }
];

const RS_items = [RS_items_1, RS_items_2, RS_items_3];

const LG_items_1 = [
  { src: LG_1_1, altText: 'Slide 1', caption: '' },
  { src: LG_1_2, altText: 'Slide 1', caption: '' },
  { src: LG_1_3, altText: 'Slide 1', caption: '' },
  { src: LG_1_4, altText: 'Slide 1', caption: '' },
  { src: LG_1_5, altText: 'Slide 1', caption: '' },
  { src: LG_1_6, altText: 'Slide 1', caption: '' }
];

const LG_items_2 = [
  { src: LG_2_1, altText: 'Slide 1', caption: '' },
  { src: LG_2_2, altText: 'Slide 1', caption: '' },
  { src: LG_2_3, altText: 'Slide 1', caption: '' },
  { src: LG_2_4, altText: 'Slide 1', caption: '' },
  { src: LG_2_5, altText: 'Slide 1', caption: '' },
  { src: LG_2_6, altText: 'Slide 1', caption: '' }
];

const LG_items_3 = [
   { src: LG_3_1, altText: 'Slide 1', caption: '' },
   { src: LG_3_2, altText: 'Slide 1', caption: '' },
   { src: LG_3_3, altText: 'Slide 1', caption: '' },
   { src: LG_3_4, altText: 'Slide 1', caption: '' },
   { src: LG_3_5, altText: 'Slide 1', caption: '' },
   { src: LG_3_6, altText: 'Slide 1', caption: '' },
];

const LG_items = [LG_items_1, LG_items_2, LG_items_3];

const MW_items_1 = [
  { src: MW_1_1, altText: 'Slide 1', caption: '' },
  { src: MW_1_2, altText: 'Slide 1', caption: '' },
  { src: MW_1_3, altText: 'Slide 1', caption: '' },
  { src: MW_1_4, altText: 'Slide 1', caption: '' },
  { src: MW_1_5, altText: 'Slide 1', caption: '' },
  { src: MW_1_6, altText: 'Slide 1', caption: '' },
];

const MW_items_2 = [
  { src: MW_2_1, altText: 'Slide 1', caption: '' },
  { src: MW_2_2, altText: 'Slide 1', caption: '' },
  { src: MW_2_3, altText: 'Slide 1', caption: '' },
  { src: MW_2_4, altText: 'Slide 1', caption: '' },
  { src: MW_2_5, altText: 'Slide 1', caption: '' },
  { src: MW_2_6, altText: 'Slide 1', caption: '' }
];

const MW_items_3 = [
  { src: MW_3_1, altText: 'Slide 1', caption: '' },
  { src: MW_3_2, altText: 'Slide 1', caption: '' },
  { src: MW_3_3, altText: 'Slide 1', caption: '' },
  { src: MW_3_4, altText: 'Slide 1', caption: '' },
  { src: MW_3_5, altText: 'Slide 1', caption: '' },
  { src: MW_3_6, altText: 'Slide 1', caption: '' }
];

const MW_items_4 = [
  { src: MW_4_1, altText: 'Slide 1', caption: '' },
  { src: MW_4_2, altText: 'Slide 1', caption: '' },
  { src: MW_4_3, altText: 'Slide 1', caption: '' },
  { src: MW_4_4, altText: 'Slide 1', caption: '' },
  { src: MW_4_5, altText: 'Slide 1', caption: '' },
  { src: MW_4_6, altText: 'Slide 1', caption: '' },
]; 

const MW_items = [MW_items_1, MW_items_2, MW_items_3, MW_items_4];

const GG_items_1 = [
   { src: GG_1_1, altText: 'Slide 1', caption: '' },
   { src: GG_1_2, altText: 'Slide 1', caption: '' },
   { src: GG_1_3, altText: 'Slide 1', caption: '' },
   { src: GG_1_4, altText: 'Slide 1', caption: '' },
   { src: GG_1_5, altText: 'Slide 1', caption: '' },
   { src: GG_1_6, altText: 'Slide 1', caption: '' },
];

const GG_items_2 = [
  { src: GG_2_1, altText: 'Slide 1', caption: '' },
  { src: GG_2_2, altText: 'Slide 1', caption: '' },
  { src: GG_2_3, altText: 'Slide 1', caption: '' },
  { src: GG_2_4, altText: 'Slide 1', caption: '' },
  { src: GG_2_5, altText: 'Slide 1', caption: '' },
  { src: GG_2_6, altText: 'Slide 1', caption: '' },
];

const GG_items = [GG_items_1, GG_items_2];

// SBC (Shop By Category) Items - 6 rows, 6 images each for first 5 rows, 3 images for 6th row
const SBC_items_1 = [
  { src: SBC_1_1, altText: 'Category 1', caption: '' },
  { src: SBC_1_2, altText: 'Category 2', caption: '' },
  { src: SBC_1_3, altText: 'Category 3', caption: '' },
  { src: SBC_1_4, altText: 'Category 4', caption: '' },
  { src: SBC_1_5, altText: 'Category 5', caption: '' },
  { src: SBC_1_6, altText: 'Category 6', caption: '' },
];

const SBC_items_2 = [
  { src: SBC_2_1, altText: 'Category 1', caption: '' },
  { src: SBC_2_2, altText: 'Category 2', caption: '' },
  { src: SBC_2_3, altText: 'Category 3', caption: '' },
  { src: SBC_2_4, altText: 'Category 4', caption: '' },
  { src: SBC_2_5, altText: 'Category 5', caption: '' },
  { src: SBC_2_6, altText: 'Category 6', caption: '' },
];

const SBC_items_3 = [
  { src: SBC_3_1, altText: 'Category 1', caption: '' },
  { src: SBC_3_2, altText: 'Category 2', caption: '' },
  { src: SBC_3_3, altText: 'Category 3', caption: '' },
  { src: SBC_3_4, altText: 'Category 4', caption: '' },
  { src: SBC_3_5, altText: 'Category 5', caption: '' },
  { src: SBC_3_6, altText: 'Category 6', caption: '' },
];

const SBC_items_4 = [
  { src: SBC_4_1, altText: 'Category 1', caption: '' },
  { src: SBC_4_2, altText: 'Category 2', caption: '' },
  { src: SBC_4_3, altText: 'Category 3', caption: '' },
  { src: SBC_4_4, altText: 'Category 4', caption: '' },
  { src: SBC_4_5, altText: 'Category 5', caption: '' },
  { src: SBC_4_6, altText: 'Category 6', caption: '' },
];

const SBC_items_5 = [
  { src: SBC_5_1, altText: 'Category 1', caption: '' },
  { src: SBC_5_2, altText: 'Category 2', caption: '' },
  { src: SBC_5_3, altText: 'Category 3', caption: '' },
  { src: SBC_5_4, altText: 'Category 4', caption: '' },
  { src: SBC_5_5, altText: 'Category 5', caption: '' },
  { src: SBC_5_6, altText: 'Category 6', caption: '' },
];

const SBC_items_6 = [
  { src: SBC_6_1, altText: 'Category 1', caption: '' },
  { src: SBC_6_2, altText: 'Category 2', caption: '' },
  { src: SBC_6_3, altText: 'Category 3', caption: '' },
];


const Home = () => {
  const navigate = useNavigate();

   const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const [rsActiveIndex, setRsActiveIndex] = useState(0);
  const [rsAnimating, setRsAnimating] = useState(false);

  const [lgActiveIndex, setLgActiveIndex] = useState(0);
  const [lgAnimating, setLgAnimating] = useState(false);

  const [mwActiveIndex, setMwActiveIndex] = useState(0);
  const [mwAnimating, setMwAnimating] = useState(false);

  const [ggActiveIndex, setGgActiveIndex] = useState(0);
  const [ggAnimating, setGgAnimating] = useState(false);

   const next = () => {
    if (animating) return;
    const nextIndex =
      activeIndex === Items.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextIndex);
  };
   
   const goToIndex = (newIndex) => {
    if (animating) return;
    setActiveIndex(newIndex);
  };

   useEffect(() => {
  const interval = setInterval(() => {
    setActiveIndex((prevIndex) =>
      prevIndex === Items.length - 1 ? 0 : prevIndex + 1
    );
  }, 4000);

  return () => clearInterval(interval);
}, []);

 const slides = Items.map((item, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setAnimating(true)}
      onExited={() => setAnimating(false)}
    >
      <img src={item.src} alt={item.altText} className="carousel-img" />
    </CarouselItem>
  ));

  
  useEffect(() => {
    const rsInterval = setInterval(() => {
      setRsActiveIndex((prevIndex) =>
        prevIndex === RS_items.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(rsInterval);
  }, []);


  

  // RS Carousel handlers
  const goToRSIndex = (newIndex) => {
    if (rsAnimating) return;
    setRsActiveIndex(newIndex);
  };

  // RS Items for indicators
  const RS_indicator_items = [
    { altText: 'Slide 1' },
    { altText: 'Slide 2' },
    { altText: 'Slide 3' }
  ];

  // RS slides - 5 images per slide
  const rs_slides = RS_items.map((group, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setRsAnimating(true)}
      onExited={() => setRsAnimating(false)}
    >
      <div className="rs-slide-group">
        {group.map((item, idx) => (
          <img key={idx} src={item.src} alt={item.altText} className="rs-carousel-img" />
        ))}
      </div>
    </CarouselItem>
  ));

  //LG carousel handlers
  useEffect(() => {
    const lgInterval = setInterval(() => {
      setLgActiveIndex((prevIndex) =>
        prevIndex === LG_items.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(lgInterval);
  }, []);

   const goToLGIndex = (newIndex) => {
    if (lgAnimating) return;
    setLgActiveIndex(newIndex);
  };

  const LG_indicator_items = [
    { altText: 'Slide 1' },
    { altText: 'Slide 2' },
    { altText: 'Slide 3' }
  ];

  // LG slides - 6 images per slide
  const lg_slides = LG_items.map((group, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setLgAnimating(true)}
      onExited={() => setLgAnimating(false)}
    >
      <div className="lg-slide-group">
        {group.map((item, idx) => (
          <img key={idx} src={item.src} alt={item.altText} className="lg-carousel-img" />
        ))}
      </div>
    </CarouselItem>
  ));

  //MW carousel handlers
  useEffect(() => {
    const mwInterval = setInterval(() => {
      setMwActiveIndex((prevIndex) =>
        prevIndex === MW_items.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(mwInterval);
  }, []);

  const goToMWIndex = (newIndex) => {
    if (mwAnimating) return;
    setMwActiveIndex(newIndex);
  };

  const MW_indicator_items = [
    { altText: 'Slide 1' },
    { altText: 'Slide 2' },
    { altText: 'Slide 3' },
    { altText: 'Slide 4' }
  ];

  // MW slides - 6 images per slide
  const mw_slides = MW_items.map((group, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setMwAnimating(true)}
      onExited={() => setMwAnimating(false)}
    >
      <div className="mw-slide-group">
        {group.map((item, idx) => (
          <img key={idx} src={item.src} alt={item.altText} className="mw-carousel-img" />
        ))}
      </div>
    </CarouselItem>
  ));

  //GG carousel handlers
  useEffect(() => {
    const ggInterval = setInterval(() => {
      setGgActiveIndex((prevIndex) =>
        prevIndex === GG_items.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(ggInterval);
  }, []);

  const goToGGIndex = (newIndex) => {
    if (ggAnimating) return;
    setGgActiveIndex(newIndex);
  };

  const GG_indicator_items = [
    { altText: 'Slide 1' },
    { altText: 'Slide 2' }
  ];

  // GG slides - 6 images per slide
  const gg_slides = GG_items.map((group, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setGgAnimating(true)}
      onExited={() => setGgAnimating(false)}
    >
      <div className="gg-slide-group">
        {group.map((item, idx) => (
          <img key={idx} src={item.src} alt={item.altText} className="gg-carousel-img" />
        ))}
      </div>
    </CarouselItem>
  ));

  return (
 <div className='home-container'>
  <div className='offer-img'>
    <img src={B1} alt='no offer' onClick={() => navigate('./nu-best-seller-styles')} />
  </div>

  

    {/* Main Banner Carousel */}
      <div className="main-carousel">
        <Carousel
          activeIndex={activeIndex}
          next={next}
          previous={() => {}}
        >
          {slides}
          <CarouselIndicators
            items={Items}
            activeIndex={activeIndex}
            onClickHandler={goToIndex}
          />
        </Carousel>
      </div> 

     <div className='rising-stars'>
      <h3 className='rs_title'>RISING STARS</h3>

      <div className='RS_carousel'>
        <Carousel
          activeIndex={rsActiveIndex}
          next={() => {}}
          previous={() => {}}
        >
          {rs_slides}
          <CarouselIndicators
            items={RS_indicator_items}
            activeIndex={rsActiveIndex}
            onClickHandler={goToRSIndex}
          />
        </Carousel>
      </div>

      <div className='luxe-grand'>
        <h3 className='lg_title'>LUXE GRAND</h3>
        <div className='LG_carousel'>
          <Carousel
            activeIndex={lgActiveIndex}
            next={() => {}}
            previous={() => {}}
          >
            {lg_slides}
            <CarouselIndicators
              items={LG_indicator_items}
              activeIndex={lgActiveIndex}
              onClickHandler={goToLGIndex}
            />
          </Carousel>
        </div>
      </div>

      <div className='medal-worthy'>
        <h3 className='mw_title'>MEDAL WORTHY</h3>
        <div className='MW_carousel'>
          <Carousel
            activeIndex={mwActiveIndex}
            next={() => {}}
            previous={() => {}}
          >
            {mw_slides}
            <CarouselIndicators
              items={MW_indicator_items}
              activeIndex={mwActiveIndex}
              onClickHandler={goToMWIndex}
            />
          </Carousel>
        </div>
      </div>
    </div>

    <div className='grand-global'>
      <h3 className='gg_title'>GRAND GLOBAL BRANDS</h3>
      <div className='GG_carousel'>
        <Carousel
          activeIndex={ggActiveIndex}
          next={() => {}}
          previous={() => {}}
        >
          {gg_slides}
          <CarouselIndicators
            items={GG_indicator_items}
            activeIndex={ggActiveIndex}
            onClickHandler={goToGGIndex}
          />
        </Carousel>
      </div>

      <div className='shop-by-category'>
        <h3 className='sbc_title'>SHOP BY CATEGORY</h3>
        <div className='sbc-grid'>
          {/* Row 1 - 6 images */}
          <div className='sbc-row sbc-row-full'>
            {SBC_items_1.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.altText} className='sbc-img' />
            ))}
          </div>
          {/* Row 2 - 6 images */}
          <div className='sbc-row sbc-row-full'>
            {SBC_items_2.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.altText} className='sbc-img' />
            ))}
          </div>
          {/* Row 3 - 6 images */}
          <div className='sbc-row sbc-row-full'>
            {SBC_items_3.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.altText} className='sbc-img' />
            ))}
          </div>
          {/* Row 4 - 6 images */}
          <div className='sbc-row sbc-row-full'>
            {SBC_items_4.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.altText} className='sbc-img' />
            ))}
          </div>
          {/* Row 5 - 6 images */}
          <div className='sbc-row sbc-row-full'>
            {SBC_items_5.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.altText} className='sbc-img' />
            ))}
          </div>
          {/* Row 6 - 3 images centered */}
          <div className='sbc-row sbc-row-center'>
            {SBC_items_6.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.altText} className='sbc-img' />
            ))}
          </div>
        </div>
      </div>

    </div>


 </div>
  );
};

export default Home;











/*

         <div className="home-container">
      
       /* SECTION 1: Hero / Banner Section (Static, not rolling carousel - refer to i1) */
       /* Myntra often has a main full-width banner or a set of top offers */
       <div className="container-fluid p-0 mb-4 banner-section">
          
           <a href="/men">
             <img src="https://placehold.co/1440x450?text=Summer+Sale+Live+Now" alt="Summer Sale" className="img-fluid w-100" />
           </a>
       </div>

    //   {/* SECTION 2: Savings / Rolling Component (refer to i2) */}
    //   {/* "Below savings is a rolling carousel... bunch of items in it" -> Horizontal Scroll */}
    //   <div className="container-fluid mb-5">
    //     <h4 className="text-uppercase fw-bold mb-3 px-3">Crazy Deals / Savings</h4>
    //     <div className="horizontal-scroll-container px-3">
    //          {/* Repeat this block for multiple items */}
    //          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
    //              <div key={item} className="scroll-card">
    //                  <div className="card border-0 shadow-sm">
    //                      <img src={`https://placehold.co/250x300?text=Deal+${item}`} className="card-img-top" alt={`Deal ${item}`} />
    //                      <div className="card-body p-2 text-center">
    //                          <h6 className="card-title fw-bold text-danger">Flat 50% Off</h6>
    //                          <p className="card-text small text-muted">On Select Brands</p>
    //                      </div>
    //                  </div>
    //              </div>
    //          ))}
    //     </div>
    //   </div>

    //   {/* SECTION 3: Shop By Category Grid (refer to i3) */}
    //   {/* "Entire container that has several cards in it" */}
    //   <div className="container mb-5">
    //     <h4 className="text-uppercase fw-bold mb-3">Shop By Category</h4>
    //     <div className="row g-3 category-grid">
    //         {[
    //             "Ethnic Wear", "Active Wear", "Western Wear", "Sports", 
    //             "Watches", "Grooming", "Footwear", "Bags & Backpacks",
    //             "Headphones", "Eyewear", "Home Decor", "Accessories"
    //         ].map((cat, index) => (
    //             <div key={index} className="col-4 col-md-3 col-lg-2">
    //                 <div className="card border-0 category-item text-center">
    //                     <div className="rounded-circle overflow-hidden mx-auto mb-2" style={{width: '100px', height: '100px', background: '#f5f5f6'}}>
    //                         <img src={`https://placehold.co/200x200?text=${cat.split(' ')[0]}`} className="w-100 h-100 object-fit-cover" alt={cat} />
    //                     </div>
    //                     <h6 className="small fw-bold" style={{fontSize: '12px'}}>{cat}</h6>
    //                 </div>
    //             </div>
    //         ))}
    //     </div>
    //   </div>

    //     {/* Global Offers / Medal Worthy Brands (Keeping some of the old grid as it fits 'i3' description too) */}
    //   <div className="container mb-5">
    //     <h4 className="text-uppercase fw-bold mb-4">Medal Worthy Brands</h4>
    //     <div className="row g-4">
    //        {[1, 2, 3, 4, 5, 6].map((brand) => (
    //            <div key={brand} className="col-6 col-md-4 col-lg-2">
    //               <div className="card border-0 text-center">
    //                  <img src={`https://placehold.co/300x400?text=Brand+${brand}`} className="card-img-top" alt="Brand" />
    //                  <div className="card-body">
    //                     <h6 className="fw-bold">Min 40% Off</h6>
    //                  </div>
    //               </div>
    //            </div>
    //        ))}
    //     </div>
    //   </div>

    // </div>

    
    
    