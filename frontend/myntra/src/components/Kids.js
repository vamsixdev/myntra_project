import React, { useState, useEffect } from 'react';
import { Carousel, CarouselItem, CarouselIndicators } from 'reactstrap';
import '../styles/kids.scss';

import k_c_1 from '../assets/k-c-1.webp';
import k_c_2 from '../assets/k-c-2.webp';
import k_c_3 from '../assets/k-c-3.webp';
import k_c_4 from '../assets/k-c-4.webp';
import k_c_5 from '../assets/k-c-5.webp';

import k_fb_1 from '../assets/k-fb-1.webp';
import k_fb_2 from '../assets/k-fb-2.webp';
import k_fb_3 from '../assets/k-fb-3.webp';
import k_fb_4 from '../assets/k-fb-4.webp';
import k_fb_5 from '../assets/k-fb-5.webp';
import k_fb_6 from '../assets/k-fb-6.webp';
import k_fb_7 from '../assets/k-fb-7.webp';
import k_fb_8 from '../assets/k-fb-8.webp';
import k_fb_9 from '../assets/k-fb-9.webp';

import k_sm_1 from '../assets/k-sm-1.webp';
import k_sm_2 from '../assets/k-sm-2.webp';
import k_sm_3 from '../assets/k-sm-3.webp';
import k_sm_4 from '../assets/k-sm-4.webp';
import k_sm_5 from '../assets/k-sm-5.webp';

import k_bb_1 from '../assets/k-bb-1.webp';
import k_bb_2 from '../assets/k-bb-2.webp';
import k_bb_3 from '../assets/k-bb-3.webp';
import k_bb_4 from '../assets/k-bb-4.webp';
import k_bb_5 from '../assets/k-bb-5.webp';
import k_bb_6 from '../assets/k-bb-6.webp';

import k_ks_1 from '../assets/k-ks-1.webp';
import k_ks_2 from '../assets/k-ks-2.webp';

import k_em_1_1 from '../assets/k-em-1-1.webp';
import k_em_1_2 from '../assets/k-em-1-2.webp';
import k_em_2_1 from '../assets/k-em-2-1.webp';
import k_em_2_2 from '../assets/k-em-2-2.webp';
import k_em_3_1 from '../assets/k-em-3-1.webp';
import k_em_3_2 from '../assets/k-em-3-2.webp';

import k_fe_1_1 from '../assets/k-fe-1-1.webp';
import k_fe_1_2 from '../assets/k-fe-1-2.webp';
import k_fe_1_3 from '../assets/k-fe-1-3.webp';
import k_fe_1_4 from '../assets/k-fe-1-4.webp';
import k_fe_1_5 from '../assets/k-fe-1-5.webp';
import k_fe_2_1 from '../assets/k-fe-2-1.webp';
import k_fe_2_2 from '../assets/k-fe-2-2.webp';
import k_fe_2_3 from '../assets/k-fe-2-3.webp';
import k_fe_2_4 from '../assets/k-fe-2-4.webp';
import k_fe_2_5 from '../assets/k-fe-2-5.webp';

import k_ib_1 from '../assets/k-ib-1.webp';
import k_ib_2 from '../assets/k-ib-2.webp';
import k_ib_3 from '../assets/k-ib-3.webp';
import k_ib_4 from '../assets/k-ib-4.webp';
import k_ib_5 from '../assets/k-ib-5.webp';

import k_tp_1 from '../assets/k-tp-1.webp';
import k_tp_2 from '../assets/k-tp-2.webp';
import k_tp_3 from '../assets/k-tp-3.webp';
import k_tp_4 from '../assets/k-tp-4.webp';
import k_tp_5 from '../assets/k-tp-5.webp';
import k_tp_6 from '../assets/k-tp-6.webp';
import k_tp_7 from '../assets/k-tp-7.webp';
import k_tp_8 from '../assets/k-tp-8.webp';
import k_tp_9 from '../assets/k-tp-9.webp';
import k_tp_10 from '../assets/k-tp-10.webp';
import k_tp_11 from '../assets/k-tp-11.webp';

const k_fb = [k_fb_1, k_fb_2, k_fb_3, k_fb_4, k_fb_5, k_fb_6, k_fb_7, k_fb_8, k_fb_9];

const k_sm = [k_sm_1, k_sm_2, k_sm_3, k_sm_4, k_sm_5];

const k_bb = [k_bb_1, k_bb_2, k_bb_3, k_bb_4, k_bb_5, k_bb_6];

const k_ks = [k_ks_1, k_ks_2];

const k_em = [
  k_em_1_1, k_em_1_2,
  k_em_2_1, k_em_2_2,
  k_em_3_1, k_em_3_2
];

const k_fe = [
  k_fe_1_1, k_fe_1_2, k_fe_1_3, k_fe_1_4, k_fe_1_5,
  k_fe_2_1, k_fe_2_2, k_fe_2_3, k_fe_2_4, k_fe_2_5
];

const k_ib = [k_ib_1, k_ib_2, k_ib_3, k_ib_4, k_ib_5];

const k_tp = [k_tp_1, k_tp_2, k_tp_3, k_tp_4, k_tp_5, k_tp_6, k_tp_7, k_tp_8, k_tp_9, k_tp_10, k_tp_11];

const k_c_Items = [
  { src: k_c_1, altText: 'Slide 1', caption: '' },
  { src: k_c_2, altText: 'Slide 2', caption: '' },
  { src: k_c_3, altText: 'Slide 3', caption: '' },
  { src: k_c_4, altText: 'Slide 4', caption: '' },
  { src: k_c_5, altText: 'Slide 5', caption: '' },
];

const Kids = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const next = () => {
    if (animating) return;
    const nextIndex = activeIndex === k_c_Items.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextIndex);
  };

  const goToIndex = (newIndex) => {
    if (animating) return;
    setActiveIndex(newIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === k_c_Items.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const slides = k_c_Items.map((item, index) => (
    <CarouselItem
      key={index}
      onExiting={() => setAnimating(true)}
      onExited={() => setAnimating(false)}
    >
      <img src={item.src} alt={item.altText} className="kids-carousel-img" />
    </CarouselItem>
  ));

  return (
    <div className="kids-container">
      <div className="kids-carousel">
        <Carousel
          activeIndex={activeIndex}
          next={next}
          previous={() => {}}
          slide={true}
        >
          {slides}
          <CarouselIndicators
            items={k_c_Items}
            activeIndex={activeIndex}
            onClickHandler={goToIndex}
          />
        </Carousel>
      </div>

      <div className='favourite-brands'>
        <h3 className='fb-title'>Favourite Brands</h3>
        <div className='fb-row'>
          {k_fb.map((img, index) => (
            <img key={index} src={img} alt={`fb-${index}`} className='fb-img' />
          ))}
        </div>
      </div>

      <div className='top-picks'>
        <h3 className='tp-title'>Top Picks</h3>
        <div className='tp-row'>
          {k_tp.map((img, index) => (
            <img key={index} src={img} alt={`tp-${index}`} className='tp-img' />
          ))}
        </div>
      </div>

      <div className='iconic-brands'>
        <h3 className='ib-title'>Iconic Brands</h3>
        <div className='ib-row'>
          {k_ib.map((img, index) => (
            <img key={index} src={img} alt={`ib-${index}`} className='ib-img' />
          ))}
        </div>
      </div>

      <div className='fancy-dress'>
        <h3 className='fe-title'>Fashion & Essentials</h3>
        <div className='fe-row'>
          {k_fe.map((img, index) => (
            <img key={index} src={img} alt={`fe-${index}`} className='fe-img' />
          ))}
        </div>
      </div>

      <div className='explore-more'>
        <h3 className='em-title'>Explore More</h3>
        <div className='em-row'>
          {k_em.map((img, index) => (
            <img key={index} src={img} alt={`em-${index}`} className='em-img' />
          ))}
        </div>
      </div>

      <div className='kids-shop'>
        <h3 className='ks-title'>the kids space</h3>
        <div className='ks-row'>
          {k_ks.map((img, index) => (
            <img key={index} src={img} alt={`ks-${index}`} className='ks-img' />
          ))}
        </div>
      </div>

      <div className='budget-buy'>
        <h3 className='bb-title'>Budget Buys</h3>
        <div className='bb-row'>
          {k_bb.map((img, index) => (
            <img key={index} src={img} alt={`bb-${index}`} className='bb-img' />
          ))}
        </div>
      </div>

      <div className='shop-more'>
        <h3 className='sm-title'>Shop More brands</h3>
        <div className='sm-row'>
          {k_sm.map((img, index) => (
            <img key={index} src={img} alt={`sm-${index}`} className='sm-img' />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Kids;
