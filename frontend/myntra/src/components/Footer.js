import React, { useContext } from 'react';
import { AiFillFacebook, AiOutlineTwitter, AiFillYoutube } from "react-icons/ai";
import { TiSocialInstagram } from "react-icons/ti";

import googleplay from '../assets/gitonplay.png';
import appstore from '../assets/donappstore.png';
import original from '../assets/original.png';
import retback from '../assets/return.png';

import { useNavigate } from 'react-router-dom';
import { footcontext } from './Header.js';

import '../styles/Footer.scss';

const Footer = () => {
  const navigate = useNavigate();
  const { footer } = useContext(footcontext);

  if (!footer) return null;

  return (
    <div className='footer'>

      {footer && <div>
        <div className='first-section'>
      {/* FIRST COLUMN */}
      <div className='footer-column'>

        <h6>ONLINE SHOPPING</h6>
        <ul>
          <li>Men</li>
          <li>Women</li>
          <li>Kids</li>
          <li>Home</li>
          <li>Beauty</li>
          <li>Genz</li>
          <li>Gift Cards</li>
          <li>Myntra Insider</li>
        </ul>

        {/* USEFUL LINKS BELOW */}
        <div className="useful-links">
          <h6>USEFUL LINKS</h6>
          <ul>
            <li>Blog</li>
            <li>Careers</li>
            <li>Site Map</li>
            <li>Corporate Information</li>
            <li>Whitehat</li>
            <li>Cleartrip</li>
            <li>Myntra Global</li>
          </ul>
        </div>

      </div>

      {/* SECOND COLUMN */}
      <div className='footer-column'>
        <h6>CUSTOMER POLICIES</h6>
        <ul>
          <li>Contact Us</li>
          <li>FAQ</li>
          <li>T&C</li>
          <li>Terms Of Use</li>
          <li>Track Orders</li>
          <li>Shipping</li>
          <li>Cancellation</li>
          <li>Privacy Policy</li>
          <li>Grievance Redressal</li>
          <li>FSSAI Food Safety</li>
          <li>Connect App</li>
        </ul>
      </div>

      {/* THIRD COLUMN */}
      <div className='footer-column experience'>
        <h6>EXPERIENCE MYNTRA APP ON MOBILE</h6>
        <div className='store-buttons'>
          <img src={googleplay} alt='gplay'/>
          <img src={appstore} alt='appstore'/>
        </div>

        <p className='keep'>KEEP IN TOUCH</p>

        <div className='social-icons'>
          <AiFillFacebook/>
          <AiOutlineTwitter/>
          <AiFillYoutube/>
          <TiSocialInstagram />
        </div>
      </div>
      
      <div className='footer-column fourth'>
        <div className='original-container'>
          <img src={original} alt='original'/>
          <p><strong>100% ORIGINAL</strong> guarantee<br/> for all products at<br/> myntra.com</p>
        </div>
        <div className='back-container'>
          <img src={retback} alt='return back'/>
          <p><strong>Return within 14</strong> days of<br/> receiving your order</p>
        </div>
      </div>
    </div>
      
      

      <div className='popular-searches'>
          <strong className='popular-title'>POPULAR SEARCHES</strong>
          <div className='search-row'>
            <p className='list-row'>Makeup | Dresses For Girls | T-Shirts |  Sandals | Headphones | Babydolls | Blazers For Men | Handbags | Ladies Watches | Bags | Sport Shoes | Reebok | Shoes | Puma Shoes | Boxers | Wallets | Tops | Earrings | Fastrack | Watches  Kurtis | Nike | Smart Watches | Titan Watches |  Designer | Blouse  Gowns  Rings  Cricket Shoes  Forever 21  Eye Makeup | Photo Frames | Punjabi Suits | Bikini | Myntra Fashion Show | Lipstick |  Saree | Watches | Dresses  Lehenga  Nike Shoes | Goggles | Bras | Suit  Chinos | Shoes | Adidas Shoes | Woodland | Shoes | Jewellery | Designers Sarees</p>
          </div>
          
          <div className='popular-footer'>
            <div>
              In case of any concern, <span onClick={() => navigate('./contactus')}>Contact Us</span> 
            </div>
            <div>
              © 2026 www.myntra.com. All rights reserved.
            </div>
            <div>
              A Flipkart company
            </div>
          </div>
          <hr></hr>

           </div>
       <div className='address'>
            <strong className='address-title'>Registered Office Address</strong>
            <div className='address-holder'>
             <div className='address-myntra'>
              <p>Buildings Alyssa,</p>
              <p>Begonia and Clover situated in Embassy Tech Village,</p>
              <p>Outer Ring Road,</p>
              <p>Devarabeesanahalli Village,</p>
              <p>Varthur Hobli,</p>
              <p>Bengaluru – 560103, India</p>
            </div>

            <div className='address-2'>
              <p>
                CIN: U72300KA2007PTC041799
              </p>
              <p>Telephone: +91-80-61561999</p>
            </div>
            </div>  
        </div>
        <hr></hr>
       
       <div className='footer-description'>

        <strong className='des-title'>ONLINE SHOPPING MADE EASY AT MYNTRA</strong>
        <p className='footer-para'>If you would like to experience the best of online shopping for men, women and kids in India, you are at the right place. Myntra is the ultimate destination for fashion and lifestyle, being host to a wide array of merchandise including clothing, footwear, accessories, jewellery, personal care products and more. It is time to redefine your style statement with our treasure-trove of trendy items. Our online store brings you the latest in designer products straight out of fashion houses. You can shop online at Myntra from the comfort of your home and get your favourites delivered right to your doorstep.</p>

        <strong className='des-title'>BEST ONLINE SHOPPING SITE IN INDIA FOR FASHION</strong>
        <p className='footer-para'>Be it clothing, footwear or accessories, Myntra offers you the ideal combination of fashion and functionality for men, women and kids. You will realise that the sky is the limit when it comes to the types of outfits that you can purchase for different occasions.</p>

        <ol className='list-holder'>
          <li className='list'>
            <strong>Smart men’s clothing -</strong>At Myntra you will find myriad options in smart formal shirts and trousers, cool T-shirts and jeans, or kurta and pyjama combinations for men. Wear your attitude with printed T-shirts. Create the back-to-campus vibe with varsity T-shirts and distressed jeans. Be it gingham, buffalo, or window-pane style, checked shirts are unbeatably smart. Team them up with chinos, cuffed jeans or cropped trousers for a smart casual look. Opt for a stylish layered look with biker jackets. Head out in cloudy weather with courage in water-resistant jackets. Browse through our innerwear section to find supportive garments which would keep you confident in any outfit.
          </li>
          <li>
            <strong>Trendy women’s clothing -</strong> Online shopping for women at Myntra is a mood-elevating experience. Look hip and stay comfortable with chinos and printed shorts this summer. Look hot on your date dressed in a little black dress, or opt for red dresses for a sassy vibe. Striped dresses and T-shirts represent the classic spirit of nautical fashion. Choose your favourites from among Bardot, off-shoulder, shirt-style, blouson, embroidered and peplum tops, to name a few. Team them up with skinny-fit jeans, skirts or palazzos. Kurtis and jeans make the perfect fusion-wear combination for the cool urbanite. Our grand sarees and lehenga-choli selections are perfect to make an impression at big social events such as weddings. Our salwar-kameez sets, kurtas and Patiala suits make comfortable options for regular wear.
          </li>
          <li>
            <strong>Fashionable footwear -</strong> While clothes maketh the man, the type of footwear you wear reflects your personality. We bring you an exhaustive lineup of options in casual shoes for men, such as sneakers and loafers. Make a power statement at work dressed in brogues and oxfords. Practice for your marathon with running shoes for men and women. Choose shoes for individual games such as tennis, football, basketball, and the like. Or step into the casual style and comfort offered by sandals, sliders, and flip-flops. Explore our lineup of fashionable footwear for ladies, including pumps, heeled boots, wedge-heels, and pencil-heels. Or enjoy the best of comfort and style with embellished and metallic flats.
          </li>
          <li>
            <strong>Stylish accessories -</strong> Myntra is one of the best online shopping sites for classy accessories that perfectly complement your outfits. You can select smart analogue or digital watches and match them up with belts and ties. Pick up spacious bags, backpacks, and wallets to store your essentials in style. Whether you prefer minimal jewellery or grand and sparkling pieces, our online jewellery collection offers you many impressive options.
          </li>
          <li>
            <strong>Fun and frolic -</strong>Online shopping for kids at Myntra is a complete joy. Your little princess is going to love the wide variety of pretty dresses, ballerina shoes, headbands and clips. Delight your son by picking up sports shoes, superhero T-shirts, football jerseys and much more from our online store. Check out our lineup of toys with which you can create memories to cherish.
          </li>
          <li>
            <strong>Beauty begins here -</strong>You can also refresh, rejuvenate and reveal beautiful skin with personal care, beauty and grooming products from Myntra. Our soaps, shower gels, skin care creams, lotions and other ayurvedic products are specially formulated to reduce the effect of aging and offer the ideal cleansing experience. Keep your scalp clean and your hair uber-stylish with shampoos and hair care products. Choose makeup to enhance your natural beauty.
          </li>
          <p className='footer-para'>Myntra is one of the best online shopping sites in India which could help transform your living spaces completely. Add colour and personality to your bedrooms with bed linen and curtains. Use smart tableware to impress your guest. Wall decor, clocks, photo frames and artificial plants are sure to breathe life into any corner of your home.</p>
        </ol>




       </div>



  </div> }
      

    
    </div>
  );
};

export default Footer;
