import React from 'react'
import { Carousel, CarouselItem, CarouselIndicators } from 'reactstrap'
import { useState, useEffect } from 'react'

import genzc1 from '../assets/genz-c-1.webp';
import genzc2 from '../assets/genz-c-2.webp';
import genzc3 from '../assets/genz-c-3.webp';
import genzc4 from '../assets/genz-c-4.webp';
import genzc5 from '../assets/genz-c-5.webp';
import genzc6 from '../assets/genz-c-6.webp';

import genz1 from '../assets/genz-1.webp';
import genz2 from '../assets/genz-2.webp';

import genz_1_1 from '../assets/genz-1-1.webp';
import genz_1_2 from '../assets/genz-1-2.webp';
import genz_1_3 from '../assets/genz-1-3.webp';
import genz_1_4 from '../assets/genz-1-4.webp';
import genz_1_5 from '../assets/genz-1-5.webp';
import genz_2_1 from '../assets/genz-2-1.webp';
import genz_2_2 from '../assets/genz-2-2.webp';
import genz_2_3 from '../assets/genz-2-3.webp';
import genz_2_4 from '../assets/genz-2-4.webp';
import genz_2_5 from '../assets/genz-2-5.webp';
import genz_3_1 from '../assets/genz-3-1.webp';
import genz_3_2 from '../assets/genz-3-2.webp';
import genz_3_3 from '../assets/genz-3-3.webp';
import genz_3_4 from '../assets/genz-3-4.webp';
import genz_3_5 from '../assets/genz-3-5.webp';


import '../styles/Genz.scss'

const Items = [
  { src: genzc1, altText: 'Slide 1', caption: '' },
  { src: genzc2, altText: 'Slide 2', caption: '' },
  { src: genzc3, altText: 'Slide 3', caption: '' },
  { src: genzc4, altText: 'Slide 4', caption: '' },
  { src: genzc5, altText: 'Slide 5', caption: '' },
  { src: genzc6, altText: 'Slide 6', caption: '' },
];

// Grid arrays - 5 images per row, 3 rows
const Row1_Items = [
  { src: genz_1_1, altText: 'Row 1 Item 1' },
  { src: genz_1_2, altText: 'Row 1 Item 2' },
  { src: genz_1_3, altText: 'Row 1 Item 3' },
  { src: genz_1_4, altText: 'Row 1 Item 4' },
  { src: genz_1_5, altText: 'Row 1 Item 5' }
];

const Row2_Items = [
  { src: genz_2_1, altText: 'Row 2 Item 1' },
  { src: genz_2_2, altText: 'Row 2 Item 2' },
  { src: genz_2_3, altText: 'Row 2 Item 3' },
  { src: genz_2_4, altText: 'Row 2 Item 4' },
  { src: genz_2_5, altText: 'Row 2 Item 5' }
];

const Row3_Items = [
  { src: genz_3_1, altText: 'Row 3 Item 1' },
  { src: genz_3_2, altText: 'Row 3 Item 2' },
  { src: genz_3_3, altText: 'Row 3 Item 3' },
  { src: genz_3_4, altText: 'Row 3 Item 4' },
  { src: genz_3_5, altText: 'Row 3 Item 5' }
];

const AllRows = [Row1_Items, Row2_Items, Row3_Items];

const Genz = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const next = () => {
    if (animating) return;
    const nextIndex = activeIndex === Items.length - 1 ? 0 : activeIndex + 1;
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
      <img src={item.src} alt={item.altText} className="genz-carousel-img" />
    </CarouselItem>
  ));

  return (
    <div className='genz-container'>
      <div className='genz-carousel'>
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

      <div className='genz-hr'>
         <img src={genz1} alt='genz 1'/>
         <img src={genz2} alt='genz 1'/>

      </div>

      <div className='genz-drip'>
        <h3>Biggest Deals On Top Drips</h3>
        <div className='genz-grid'>
          {AllRows.map((row, rowIndex) => (
            <div key={rowIndex} className='genz-grid-row'>
              {row.map((item, itemIndex) => (
                <img 
                  key={itemIndex} 
                  src={item.src} 
                  alt={item.altText} 
                  className='genz-grid-img'
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Genz