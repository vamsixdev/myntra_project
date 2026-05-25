import React, { useState, useContext, createContext } from "react";
// import { Link } from "react-router-dom";
import "../styles/Header.scss";
import { CiUser } from "react-icons/ci";
import { PiHandbagLight } from "react-icons/pi";
import wishlist from "../assets/wishlist.png";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

import studiom from '../assets/studiom.png';
import sbanner from '../assets/sbanner.png';
// import Footer from "./Footer";

import { headercontext } from "./Tshirt.js";

import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Button,
  Badge
} from "reactstrap";


export const footcontext = createContext();


const Header = () => {
  const {header} = useContext(headercontext);
  const navigate = useNavigate();
  const [menDropdownOpen, setMenDropdownOpen] = useState(false);
  const [womenDropdownOpen, setWomenDropdownOpen] = useState(false);
  const [kidsDropdownOpen, setKidsDropdownOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [beautyDropdownOpen, setBeautyDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [genzDropdownOpen, setGenzDropdownOpen] = useState(false);
  const [studioDropdown, setStudioDropdown] = useState(false);

  const { setFooter } = useContext(footcontext);
  
  const toggleMen = () => setMenDropdownOpen(!menDropdownOpen);
  const toggleWomen = () => setWomenDropdownOpen(!womenDropdownOpen);
  const toggleKids = () => setKidsDropdownOpen(!kidsDropdownOpen);
  const toggleHome = () => setHomeDropdownOpen(!homeDropdownOpen);
  const toggleBeauty = () => setBeautyDropdownOpen(!beautyDropdownOpen);
  const toggleProfile = () => setProfileDropdownOpen(!profileDropdownOpen);
  const toggleGenz = () => setGenzDropdownOpen(!genzDropdownOpen);
  const togglestudio = () => setStudioDropdown(!studioDropdown);

  return (

    <header className="header">
      {header && 
        <div className="header__container">
        <div className="header__logo" onClick={() => navigate('./')}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png"
            alt="Myntra"
          />
        </div>

           
       

        <nav className="header__nav">
          <ul className="header__nav__list">
          <Dropdown
            isOpen={menDropdownOpen}
            toggle={toggleMen}
            className="men-dropdown"
            onMouseEnter={() => setMenDropdownOpen(true)}
            onMouseLeave={() => setMenDropdownOpen(false)}
            direction="down"
          >
            <DropdownToggle
              tag="span"
              className="header__nav__item"
              data-toggle="dropdown"
              aria-expanded={menDropdownOpen}
              onClick={() => navigate('/men')}
            >
              Men
            </DropdownToggle>

            <DropdownMenu className="men-dropdown-menu">
              <div className="men-dropdown-columns">
                <div className="men-dropdown-column">
                  <div className="men-dropdown-h1">
                    Topwear
                  </div>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('/men-tshirts/mentshirts')}>
                    T-Shirts
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-casual-shirts')}>
                    Casual Shirts
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-formal-shirts')}>
                    Formal Shirts
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-sweat-shirts')}>
                    Sweatshirts
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-sweatshirts')}>
                    Sweaters
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-jackets')}>
                    Jackets
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-blazers')}>
                    Blazers & Coats
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./men-suits')}>
                    Suits
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./rain-jacket')}>
                    Rain Jackets
                  </DropdownItem>
                   <DropdownItem divider />
                  <div className="men-dropdown-h1">
                     Indian & Festive Wear
                  </div>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./')}>
                    Kurtas & Kurta Sets
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./')}>
                    Sherwanis
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./')}>
                    Nehru Jackets
                  </DropdownItem>
                  <DropdownItem className="men-menu-item" onClick={() => navigate('./')}>
                    Dhotis
                  </DropdownItem>
                </div>
                <div className="men-dropdown-column men-dropdown-column-2">
                    <div className="men-dropdown-h1">
                      Bottomwear
                    </div>
                    <DropdownItem className="men-menu-item">
                      Jeans
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Casual Trousers
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Formal Trousers
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Shorts
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Track Pants & Joggers
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="men-dropdown-h1">
                      Innerwear & Sleepwear
                    </div>
                    <DropdownItem className="men-menu-item">
                      Briefs & Trunks
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Boxers
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Vests
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Sleepwear & Loungewear
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Thermals
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="men-dropdown-h1">
                      Plus Size
                    </div>
                  </div>
                  <div className="men-dropdown-column men-dropdown-column-3">
                    <div className="men-dropdown-h1">
                      Footwear
                      </div>                    
                      <DropdownItem className="men-menu-item">
                        Casual Shoes
                      </DropdownItem>
                      <DropdownItem className="men-menu-item">
                        Sports Shoes
                      </DropdownItem>
                      <DropdownItem className="men-menu-item">
                        Formal Shoes
                      </DropdownItem>
                      <DropdownItem className="men-menu-item">
                        Sneakers
                      </DropdownItem>
                      <DropdownItem className="men-menu-item">
                        Sandals & Floaters
                      </DropdownItem>
                      <DropdownItem className="men-menu-item">
                        Flip Flops
                      </DropdownItem>
                      <DropdownItem className="men-menu-item">
                        Socks
                      </DropdownItem>
                      <DropdownItem divider />
                      <div className="men-dropdown-h1">
                        Personal Care & Grooming
                      </div>
                      <div className="men-dropdown-h1">
                        Sunglasses & Frames
                      </div>
                      <div className="men-dropdown-h1">
                        Watches
                      </div>
                  </div>
                  <div className="men-dropdown-column men-dropdown-column-4">
                    <div className="men-dropdown-h1">
                         Sports & Active Wear
                    </div>
                    <DropdownItem className="men-menu-item">
                        Sports Shoes
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Sports Sandals
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">   
                    Active T-Shirts
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Track Pants & Shorts
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Tracksuits
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Jackets & Sweatshirts
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Sports Accessories
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                       Swimwear
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="men-dropdown-h1">
                       Gadgets
                    </div>
                    <DropdownItem className="men-menu-item">
                      Smart Wearables
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Fitness Gadgets 
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                      Headphones
                    </DropdownItem>
                    <DropdownItem className="men-menu-item">
                     Speakers
                    </DropdownItem>
                  </div>
                <div className="men-dropdown-column men-dropdown-column-5" >
                  <div className="men-dropdown-h1">
                      Fashion Accessories
                  </div>
                  <DropdownItem className="men-menu-item">
                     Wallets
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                     Belts
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Perfumes & Body Mists
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Trimmers
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">          
                     Deodorants
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Ties, Cufflinks & Pocket Squares
                  </DropdownItem>
                  <DropdownItem className="men-menu-item"> 
                    Accessory Gift Sets
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Caps & Hats
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Mufflers, Scarves & Gloves
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Phone Cases
                  </DropdownItem>
                  <DropdownItem className="men-menu-item">
                    Rings & Wristwear
                  </DropdownItem>
                  <DropdownItem>
                    Helmets
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="men-dropdown-h1">
                    Bags & Backpacks
                  </div>
                  <div className="men-dropdown-h1">
                     Luggages & Trolleys
                  </div>
                
                </div>

              </div>
            </DropdownMenu>
            
          </Dropdown>
          
          <Dropdown
          isOpen={womenDropdownOpen}
            toggle={toggleWomen}
            className="women-dropdown"
            onMouseEnter={() => setWomenDropdownOpen(true)}
            onMouseLeave={() => setWomenDropdownOpen(false)}
            direction="down"
          >
          
          <DropdownToggle
          tag="span"
              className="header__nav__item"
              data-toggle="dropdown"
              aria-expanded={womenDropdownOpen}
              onClick={() => navigate('/women')}
          >
                Women        
          </DropdownToggle>    

           <DropdownMenu className="women-dropdown-menu">
              <div className="women-dropdown-columns">
                <div className="women-dropdown-column">
                  <div className="women-dropdown-h1">
                    Indian & Fusion Wear
                  </div>
                  <DropdownItem className="women-menu-item" onClick={() => navigate('/women-kurtas/womenkurtas')}>
                    Kurtas & Suits    
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Kurtis, Tunics & Tops
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Sarees 
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Ethnic Wear
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Leggings, Salwars & Churidars
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Skirts & Palazzos
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Dress Materials
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Lehenga Cholis
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Dupattas & Shawls
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Jackets
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="women-dropdown-h1">
                    Belts, Scarves & More
                  </div>
                  <div className="women-dropdown-h1">
                    Watches & Wearables
                  </div>

                </div>
                <div className="women-dropdown-column women-dropdown-column-2">
                  <div className="women-dropdown-h1">
                    Western Wear
                  </div>
                  <DropdownItem className="women-menu-item">
                    Dresses
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Tops
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Tshirts
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Jeans
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Trousers & Capris
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Shorts & Skirts
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Co-ords
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Playsuits
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Jumpsuits
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Shrugs
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Sweaters & Sweatshirts
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Jackets & Coats
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Blazers & Waistcoats
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="women-dropdown-h1">
                    Plus Size
                  </div>

                </div>
                <div className="women-dropdown-column women-dropdown-column-3">
                  <div className="women-dropdown-h1">
                    Maternity
                  </div>
                  <div className="women-dropdown-h1">
                    Sunglasses & Frames
                  </div>
                  <div className="women-dropdown-h1">
                    Footwear
                  </div>
                  <DropdownItem className="women-menu-item">
                    Flats
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Casual Shoes
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Heels
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Boots
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Sports Shoes & Floaters
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="women-dropdown-h1">
                    Sports & Active Wear
                  </div>
                  <DropdownItem className="women-menu-item">
                    Clothing
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Footwear
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Sports Accessories
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Sports Equipment
                  </DropdownItem>
                </div>
                <div className="women-dropdown-column women-dropdown-column-4">
                  <div className="women-dropdown-h1">
                     Lingerie & Sleepwear
                  </div>
                  <DropdownItem className="women-menu-item">
                    Bra
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Briefs
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Shapewear
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Sleepwear & Loungewear
                  </DropdownItem >
                  <DropdownItem className="women-menu-item">
                    Swimwear
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Camisoles & Thermals
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="women-dropdown-h1">
                    Beauty & Personal Care
                  </div>
                  <DropdownItem className="women-menu-item">
                    Makeup
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Skincare
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Premium Beauty
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Lipsticks
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Fragrances
                  </DropdownItem>
                </div>
                <div className="women-dropdown-column women-dropdown-column-5">
                  <div className="women-dropdown-h1">
                    Gadgets
                  </div>
                  <DropdownItem className="women-menu-item">
                    Smart Wearables
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Fitness Gadgets
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Headphones
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Speakers
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="women-dropdown-h1">
                    Jewellery
                  </div>
                  <DropdownItem className="women-menu-item">
                    Fashion Jewellery
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Fine Jewellery
                  </DropdownItem>
                  <DropdownItem className="women-menu-item">
                    Earrings
                  </DropdownItem>
                  <DropdownItem divider />
                  <div className="women-dropdown-h1">
                    Backpacks
                  </div>
                  <div className="women-dropdown-h1">
                    Handbags, Bags & Wallets
                  </div>
                  <div className="women-dropdown-h1">
                    Luggages & Trolleys
                  </div>

                </div>
              </div>
           </DropdownMenu> 


          </Dropdown>         


            
            
            <Dropdown
              isOpen={kidsDropdownOpen}
              toggle={toggleKids}
              className="kids-dropdown"
              onMouseEnter={() => setKidsDropdownOpen(true)}
              onMouseLeave={() => setKidsDropdownOpen(false)}
              direction="down"
            >
              <DropdownToggle
                tag="span"
                className="header__nav__item"
                data-toggle="dropdown"
                aria-expanded={kidsDropdownOpen}
                onClick={() => navigate('/kids')}
              >
                Kids
              </DropdownToggle>

              <DropdownMenu className="kids-dropdown-menu">
                <div className="kids-dropdown-columns">
                  <div className="kids-dropdown-column">
                    <div className="kids-dropdown-h1">
                      Boys Clothing
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-tshirts')}>
                      T-Shirts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-shirts')}>
                      Shirts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-shorts')}>
                      Shorts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-jeans')}>
                      Jeans
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-trousers')}>
                      Trousers
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-clothing-sets')}>
                      Clothing Sets
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-ethnic-wear')}>
                      Ethnic Wear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-track-pants')}>
                      Track Pants & Pyjamas
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-jackets')}>
                      Jacket, Sweater & Sweatshirts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-party-wear')}>
                      Party Wear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-innerwear')}>
                      Innerwear & Thermals
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-nightwear')}>
                      Nightwear & Loungewear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-boys-value-packs')}>
                      Value Packs
                    </DropdownItem>
                  </div>
                  <div className="kids-dropdown-column kids-dropdown-column-2">
                    <div className="kids-dropdown-h1">
                      Girls Clothing
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-dresses')}>
                      Dresses
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-tops')}>
                      Tops
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-tshirts')}>
                      Tshirts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-clothing-sets')}>
                      Clothing Sets
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-lehenga-choli')}>
                      Lehenga choli
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-kurta-sets')}>
                      Kurta Sets
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-party-wear')}>
                      Party wear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-dungarees')}>
                      Dungarees & Jumpsuits
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-skirts-shorts')}>
                      Skirts & shorts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-tights-leggings')}>
                      Tights & Leggings
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-jeans-trousers')}>
                      Jeans, Trousers & Capris
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-jackets')}>
                      Jacket, Sweater & Sweatshirts
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-innerwear')}>
                      Innerwear & Thermals
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-nightwear')}>
                      Nightwear & Loungewear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-girls-value-packs')}>
                      Value Packs
                    </DropdownItem>
                  </div>
                  <div className="kids-dropdown-column kids-dropdown-column-3">
                    <div className="kids-dropdown-h1 pink-heading">
                      Footwear
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-casual-shoes')}>
                      Casual Shoes
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-flipflops')}>
                      Flipflops
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-sports-shoes')}>
                      Sports Shoes
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-flats')}>
                      Flats
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-sandals')}>
                      Sandals
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-heels')}>
                      Heels
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-school-shoes')}>
                      School Shoes
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-footwear-socks')}>
                      Socks
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="kids-dropdown-h1 pink-heading">
                      Toys & Games
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-toys-learning')}>
                      Learning & Development
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-toys-activity')}>
                      Activity Toys
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-toys-soft')}>
                      Soft Toys
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-toys-action-figure')}>
                      Action Figure / Play set
                    </DropdownItem>
                  </div>
                  <div className="kids-dropdown-column kids-dropdown-column-4">
                    <div className="kids-dropdown-h1">
                      Infants
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-bodysuits')}>
                      Bodysuits
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-rompers')}>
                      Rompers & Sleepsuits
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-clothing-sets')}>
                      Clothing Sets
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-tshirts-tops')}>
                      Tshirts & Tops
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-dresses')}>
                      Dresses
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-bottom-wear')}>
                      Bottom wear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-winter-wear')}>
                      Winter Wear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-innerwear')}>
                      Innerwear & Sleepwear
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-infants-care')}>
                      Infant Care
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="kids-dropdown-h1">
                      Home & Bath
                    </div>
                    <div className="kids-dropdown-h1">
                      Personal Care
                    </div>
                  </div>
                  <div className="kids-dropdown-column kids-dropdown-column-5">
                    <div className="kids-dropdown-h1">
                      Kids Accessories
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-accessories-bags')}>
                      Bags & Backpacks
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-accessories-watches')}>
                      Watches
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-accessories-jewellery')}>
                      Jewellery & Hair accessory
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-accessories-sunglasses')}>
                      Sunglasses
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-accessories-masks')}>
                      Masks & Protective Gears
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-accessories-caps')}>
                      Caps & Hats
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="kids-dropdown-h1">
                      Brands
                    </div>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-hm')}>
                      H&M
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-max')}>
                      Max Kids
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-pantaloons')}>
                      Pantaloons
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-ucb')}>
                      United Colors Of Benetton Kids
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-yk')}>
                      YK
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-uspolo')}>
                      U.S. Polo Assn. Kids
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-mothercare')}>
                      Mothercare
                    </DropdownItem>
                    <DropdownItem className="kids-menu-item" onClick={() => navigate('./kids-brands-hrx')}>
                      HRX
                    </DropdownItem>
                  </div>
                </div>
              </DropdownMenu>
            </Dropdown>
            
            <Dropdown
              isOpen={homeDropdownOpen}
              toggle={toggleHome}
              className="home-dropdown"
              onMouseEnter={() => setHomeDropdownOpen(true)}
              onMouseLeave={() => setHomeDropdownOpen(false)}
              direction="down"
            >
              <DropdownToggle
                tag="span"
                className="header__nav__item"
                data-toggle="dropdown"
                aria-expanded={homeDropdownOpen}
                onClick={() => navigate('/homeutility')}
              >
                Home
              </DropdownToggle>

              <DropdownMenu className="home-dropdown-menu">
                <div className="home-dropdown-columns">
                  <div className="home-dropdown-column">
                    <div className="home-dropdown-h1">
                      Bed Linen & Furnishing
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bed-runners')}>
                      Bed Runners
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-mattress-protectors')}>
                      Mattress Protectors
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bedsheets')}>
                      Bedsheets
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bedding-sets')}>
                      Bedding Sets
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-blankets-quilts')}>
                      Blankets, Quilts & Dohars
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-pillows-covers')}>
                      Pillows & Pillow Covers
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bed-covers')}>
                      Bed Covers
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-diwan-sets')}>
                      Diwan Sets
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-chair-pads')}>
                      Chair Pads & Covers
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-sofa-covers')}>
                      Sofa Covers
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="home-dropdown-h1">
                      Flooring
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-floor-runners')}>
                      Floor Runners
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-carpets')}>
                      Carpets
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-floor-mats')}>
                      Floor Mats & Dhurries
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-door-mats')}>
                      Door Mats
                    </DropdownItem>
                  </div>
                  <div className="home-dropdown-column home-dropdown-column-2">
                    <div className="home-dropdown-h1">
                      Bath
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bath-towels')}>
                      Bath Towels
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-hand-face-towels')}>
                      Hand & Face Towels
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-beach-towels')}>
                      Beach Towels
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-towels-set')}>
                      Towels Set
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bath-rugs')}>
                      Bath Rugs
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bath-robes')}>
                      Bath Robes
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-bathroom-accessories')}>
                      Bathroom Accessories
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-shower-curtains')}>
                      Shower Curtains
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="home-dropdown-h1">
                      Lamps & Lighting
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-floor-lamps')}>
                      Floor Lamps
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-ceiling-lamps')}>
                      Ceiling Lamps
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-table-lamps')}>
                      Table Lamps
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-wall-lamps')}>
                      Wall Lamps
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-outdoor-lamps')}>
                      Outdoor Lamps
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-string-lights')}>
                      String Lights
                    </DropdownItem>
                  </div>
                  <div className="home-dropdown-column home-dropdown-column-3">
                    <div className="home-dropdown-h1 pink-heading">
                      Home Décor
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-plants')}>
                      Plants & Planters
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-aromas')}>
                      Aromas & Candles
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-clocks')}>
                      Clocks
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-mirrors')}>
                      Mirrors
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-wall')}>
                      Wall Décor
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-festive')}>
                      Festive Decor
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-pooja')}>
                      Pooja Essentials
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-shelves')}>
                      Wall Shelves
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-fountains')}>
                      Fountains
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-showpieces')}>
                      Showpieces & Vases
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-decor-ottoman')}>
                      Ottoman
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="home-dropdown-h1 pink-heading">
                      Cushions & Cushion Covers
                    </div>
                    <div className="home-dropdown-h1 pink-heading">
                      Curtains
                    </div>
                  </div>
                  <div className="home-dropdown-column home-dropdown-column-4">
                    <div className="home-dropdown-h1">
                      Furniture
                    </div>
                    <div className="home-dropdown-h1">
                      Home Gift Sets
                    </div>
                    <div className="home-dropdown-h1">
                      Kitchen & Table
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-table-runners')}>
                      Table Runners
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-dinnerware')}>
                      Dinnerware & Serveware
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-cups-mugs')}>
                      Cups and Mugs
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-bakeware')}>
                      Bakeware & Cookware
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-storage')}>
                      Kitchen Storage & Tools
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-bar-drinkware')}>
                      Bar & Drinkware
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-kitchen-table-covers')}>
                      Table Covers & Furnishings
                    </DropdownItem>
                  </div>
                  <div className="home-dropdown-column home-dropdown-column-5">
                    <div className="home-dropdown-h1">
                      Storage
                    </div>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-storage-bins')}>
                      Bins
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-storage-hangers')}>
                      Hangers
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-storage-organisers')}>
                      Organisers
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-storage-hooks')}>
                      Hooks & Holders
                    </DropdownItem>
                    <DropdownItem className="home-menu-item" onClick={() => navigate('./home-storage-laundry')}>
                      Laundry Bags
                    </DropdownItem>
                  </div>
                </div>
              </DropdownMenu>
            </Dropdown>
            <Dropdown
              isOpen={beautyDropdownOpen}
              toggle={toggleBeauty}
              className="beauty-dropdown"
              onMouseEnter={() => setBeautyDropdownOpen(true)}
              onMouseLeave={() => setBeautyDropdownOpen(false)}
              direction="down"
            >
              <DropdownToggle
                tag="span"
                className="header__nav__item"
                data-toggle="dropdown"
                aria-expanded={beautyDropdownOpen}
                onClick={() => navigate('/beauty')}
              >
                Beauty
              </DropdownToggle>

              <DropdownMenu className="beauty-dropdown-menu">
                <div className="beauty-dropdown-columns">
                  <div className="beauty-dropdown-column">
                    <div className="beauty-dropdown-h1">
                      Makeup
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-lipstick')}>
                      Lipstick
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-lip-gloss')}>
                      Lip Gloss
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-lip-liner')}>
                      Lip Liner
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-mascara')}>
                      Mascara
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-eyeliner')}>
                      Eyeliner
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-kajal')}>
                      Kajal
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-eyeshadow')}>
                      Eyeshadow
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-foundation')}>
                      Foundation
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-primer')}>
                      Primer
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-concealer')}>
                      Concealer
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-compact')}>
                      Compact
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-makeup-nail-polish')}>
                      Nail Polish
                    </DropdownItem>
                  </div>
                  <div className="beauty-dropdown-column beauty-dropdown-column-2">
                    <div className="beauty-dropdown-h1">
                      Skincare, Bath & Body
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-face-moisturiser')}>
                      Face Moisturiser
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-cleanser')}>
                      Cleanser
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-masks-peel')}>
                      Masks & Peel
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-sunscreen')}>
                      Sunscreen
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-serum')}>
                      Serum
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-face-wash')}>
                      Face Wash
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-eye-cream')}>
                      Eye Cream
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-skincare-lip-balm')}>
                      Lip Balm
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-body-lotion')}>
                      Body Lotion
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-body-wash')}>
                      Body Wash
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-body-scrub')}>
                      Body Scrub
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-hand-cream')}>
                      Hand Cream
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="beauty-dropdown-h1">
                      Baby Care
                    </div>
                    <div className="beauty-dropdown-h1">
                      Masks
                    </div>
                  </div>
                  <div className="beauty-dropdown-column beauty-dropdown-column-3">
                    <div className="beauty-dropdown-h1 pink-heading">
                      Haircare
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-shampoo')}>
                      Shampoo
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-conditioner')}>
                      Conditioner
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-hair-cream')}>
                      Hair Cream
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-hair-oil')}>
                      Hair Oil
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-hair-gel')}>
                      Hair Gel
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-hair-color')}>
                      Hair Color
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-hair-serum')}>
                      Hair Serum
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-haircare-hair-accessory')}>
                      Hair Accessory
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="beauty-dropdown-h1 pink-heading">
                      Fragrances
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-fragrances-perfume')}>
                      Perfume
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-fragrances-deodorant')}>
                      Deodorant
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-fragrances-body-mist')}>
                      Body Mist
                    </DropdownItem>
                  </div>
                  <div className="beauty-dropdown-column beauty-dropdown-column-4">
                    <div className="beauty-dropdown-h1">
                      Appliances
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-appliances-hair-straightener')}>
                      Hair Straightener
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-appliances-hair-dryer')}>
                      Hair Dryer
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-appliances-epilator')}>
                      Epilator
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="beauty-dropdown-h1">
                      Men's Grooming
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-mens-trimmers')}>
                      Trimmers
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-mens-beard-oil')}>
                      Beard Oil
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-mens-hair-wax')}>
                      Hair Wax
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="beauty-dropdown-h1">
                      Beauty Gift & Makeup Set
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-gift-beauty-gift')}>
                      Beauty Gift
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-gift-makeup-kit')}>
                      Makeup Kit
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="beauty-dropdown-h1">
                      Premium Beauty
                    </div>
                    <div className="beauty-dropdown-h1">
                      Wellness & Hygiene
                    </div>
                  </div>
                  <div className="beauty-dropdown-column beauty-dropdown-column-5">
                    <div className="beauty-dropdown-h1">
                      Top Brands
                    </div>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-lakme')}>
                      Lakme
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-maybelline')}>
                      Maybelline
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-loreal')}>
                      LOreal
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-philips')}>
                      Philips
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-bath-body-works')}>
                      Bath & Body Works
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-the-body-shop')}>
                      THE BODY SHOP
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-biotique')}>
                      Biotique
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-mamaearth')}>
                      Mamaearth
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-mcaffeine')}>
                      MCaffeine
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-nivea')}>
                      Nivea
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-lotus-herbals')}>
                      Lotus Herbals
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-loreal-professionnel')}>
                      LOreal Professionnel
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-kama-ayurveda')}>
                      KAMA AYURVEDA
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-mac')}>
                      M.A.C
                    </DropdownItem>
                    <DropdownItem className="beauty-menu-item" onClick={() => navigate('./beauty-brands-forest-essentials')}>
                      Forest Essentials
                    </DropdownItem>
                  </div>
                </div>
              </DropdownMenu>
            </Dropdown>
            
            <Dropdown
              isOpen={genzDropdownOpen}
              toggle={toggleGenz}
              className="genz-dropdown"
              onMouseEnter={() => setGenzDropdownOpen(true)}
              onMouseLeave={() => setGenzDropdownOpen(false)}
              direction="down"
            >
              <DropdownToggle
                tag="span"
                className="header__nav__item"
                data-toggle="dropdown"
                aria-expanded={genzDropdownOpen}
                onClick={() => navigate('/genz')}
              >
                GenZ
              </DropdownToggle>

              <DropdownMenu className="genz-dropdown-menu">
                <div className="genz-dropdown-columns">
                  <div className="genz-dropdown-column">
                    <div className="genz-dropdown-h1">
                      Women's Western Wear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-dresses')}>
                      Dresses Under ₹599
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-tops')}>
                      Tops Under ₹399
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-jeans')}>
                      Jeans Under ₹599
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-trousers')}>
                      Trousers Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-tshirts')}>
                      T-shirts Under ₹299
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-shirts')}>
                      Shirts Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-skirts')}>
                      Skirts Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-shorts')}>
                      Shorts Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-coords')}>
                      Co-ords Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-jumpsuits')}>
                      Jumpsuits Under ₹899
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-track-pants')}>
                      Track pants Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-jackets')}>
                      Jackets Under ₹899
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-sweatshirts')}>
                      Sweatshirts Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-sweaters')}>
                      Sweaters Under ₹899
                    </DropdownItem>
                  </div>
                  <div className="genz-dropdown-column genz-dropdown-column-2">
                    <div className="genz-dropdown-h1">
                      Women's Ethnic Wear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-kurtas')}>
                      Kurtas Under ₹399
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-kurtis')}>
                      Kurtis Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-kurta-sets')}>
                      Kurta sets Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-ethnic-dresses')}>
                      Ethnic Dresses Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-palazzos')}>
                      Palazzos Under ₹799
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="genz-dropdown-h1">
                      Lingerie & Loungewear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-bras')}>
                      Bras Under ₹399
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-night-suits')}>
                      Night suits Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-nightdresses')}>
                      Nightdresses Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-lounge-pants')}>
                      Lounge pants Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-briefs')}>
                      Briefs Under ₹599
                    </DropdownItem>
                  </div>
                  <div className="genz-dropdown-column genz-dropdown-column-3">
                    <div className="genz-dropdown-h1">
                      Men's Casual Wear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-tshirts')}>
                      T-shirts Under ₹299
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-shirts')}>
                      Shirts Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-jeans')}>
                      Jeans Under ₹599
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-trousers')}>
                      Trousers Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-shorts')}>
                      Shorts Under ₹599
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-track-pants')}>
                      Track pants Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-jackets')}>
                      Jackets Under ₹899
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-sweatshirts')}>
                      Sweatshirts Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-sweaters')}>
                      Sweaters Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-coords')}>
                      Co-ords Under ₹999
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="genz-dropdown-h1">
                      Men's Occassion Wear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-kurtas')}>
                      Kurtas Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-kurta-sets')}>
                      Kurta Sets Under ₹999
                    </DropdownItem>
                  </div>
                  <div className="genz-dropdown-column genz-dropdown-column-4">
                    <div className="genz-dropdown-h1">
                      Women's Footwear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-heels')}>
                      Heels Under ₹599
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-flats')}>
                      Flats Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-casual-shoes')}>
                      Casual shoes Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-sports-shoes')}>
                      Sports shoes Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-flip-flops')}>
                      Flip flops Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-boots')}>
                      Boots Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-women-ballerinas')}>
                      Ballerinas Under ₹799
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="genz-dropdown-h1">
                      Men's Footwear
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-casual-shoes')}>
                      Casual shoes Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-sports-shoes')}>
                      Sports shoes Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-formal-shoes')}>
                      Formal shoes Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-sandals')}>
                      Sandals Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-flip-flops')}>
                      Flip flops Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-men-boots')}>
                      Boots Under ₹999
                    </DropdownItem>
                  </div>
                  <div className="genz-dropdown-column genz-dropdown-column-5">
                    <div className="genz-dropdown-h1">
                      Beauty & Grooming
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-beauty-skincare')}>
                      Skincare Under ₹299
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-beauty-haircare')}>
                      Haircare Under ₹399
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-beauty-bath-body')}>
                      Bath & Body Under ₹399
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-beauty-makeup')}>
                      MakeUp Under ₹299
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-beauty-fragrances')}>
                      Fragrances Under ₹399
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-beauty-appliances')}>
                      Appliances Under ₹999
                    </DropdownItem>
                    <DropdownItem divider />
                    <div className="genz-dropdown-h1">
                      Accessories
                    </div>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-jewellery')}>
                      Jewellery Under ₹299
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-handbags')}>
                      Handbags Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-clutches')}>
                      Clutches Under ₹999
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-backpacks')}>
                      Backpacks Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-wallets')}>
                      Wallets Under ₹499
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-sunglasses')}>
                      Sunglasses Under ₹699
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-belts')}>
                      Belts Under ₹799
                    </DropdownItem>
                    <DropdownItem className="genz-menu-item" onClick={() => navigate('./genz-accessories-caps')}>
                      Caps Under ₹899
                    </DropdownItem>
                  </div>
                </div>
              </DropdownMenu>
            </Dropdown>

          <Dropdown
          isOpen={studioDropdown}
          toggle={togglestudio}
          onMouseEnter={() => setStudioDropdown(true)}
          onMouseLeave={() => setStudioDropdown(false)}
          direction="down"
          className="studio-dropdown"
          >

            <DropdownToggle
             tag='span'
             data-toggle="dropdown"
             aria-expanded={studioDropdown}
             className="header__nav__item"
             onClick={() => navigate('/studio')}
            >
              Studio<sup style={{color: 'red'}}>new</sup>
            </DropdownToggle>

            <DropdownMenu className="studio-dropdown-menu">

            <div className="studio-holder">
              <div >
              <img className="s-img" src={studiom} alt="missing"/>
             </div>
             <p className="s-title">Your daily inspiration for everything <br/> fashion</p>
             <div >
              <img className="b-img" src={sbanner} alt="missing"/>
             </div>

             <button className="s-btn">EXPLORE STUDIO</button>

            </div>
             
              
            </DropdownMenu>
          </Dropdown>


            
          </ul>
        </nav>

        <div className="header__search">
          <div className="header__search__wrapper">
            <span className="header__search__icon">
              <IoSearchOutline size={16} />
            </span>
            <input
              type="text"
              className="header__search__input"
              placeholder="Search for products, brands and more"
            />
          </div>
        </div>

        <div className="header__actions">
          
            <Dropdown 
              isOpen={profileDropdownOpen} 
              toggle={toggleProfile}
              className="profile-dropdown"
              onMouseEnter={() => setProfileDropdownOpen(true)}
              onMouseLeave={() => setProfileDropdownOpen(false)}
              direction="down"
            >
              <DropdownToggle 
                tag="div" 
                className="header__actions__item profile-action"
                data-toggle="dropdown"
                aria-expanded={profileDropdownOpen}
              >
                <span className="header__actions__item__icon">
                  <CiUser size={20} />
                </span>
                <span className="header__actions__item__label">Profile</span>
              </DropdownToggle>
              <DropdownMenu className="profile-dropdown-menu" end>
                <div className="profile-dropdown-header">
                  <h6 className="welcome-text">Welcome</h6>
                  <p className="sub-text">To access account and manage orders</p>
                  <Button 
                    className="login-btn"
                    onClick={() => { navigate('/register-user'); setFooter(false)}}
                  >
                    LOGIN / SIGNUP
                  </Button>
                </div>
                <DropdownItem divider className="custom-divider" />
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/orders')}>
                  Orders
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('./wishlist')}>
                  Wishlist
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/gift-cards')}>
                  Gift Cards
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/contact-us')}>
                  Contact Us
                </DropdownItem>
                <DropdownItem className="profile-menu-item myntra-insider" onClick={() => navigate('/myntra-insider')}>
                  Myntra Insider
                  <Badge color="danger" className="new-badge">NEW</Badge>
                </DropdownItem>
                <DropdownItem divider className="custom-divider" />
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/myntra-credit')}>
                  Myntra Credit
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/coupons')}>
                  Coupons
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/saved-cards')}>
                  Saved Cards
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/saved-vpa')}>
                  Saved VPA
                </DropdownItem>
                <DropdownItem className="profile-menu-item" onClick={() => navigate('/saved-addresses')}>
                  Saved Addresses
                </DropdownItem>
              </DropdownMenu>
              
            </Dropdown>
          
          
            <div className="header__actions__item" onClick={() => navigate('./wishlist')}>
              <span className="header__actions__item__icon">
              <img className="love" style={{}} src={wishlist} alt="love" />
            </span>
            <span className="header__actions__item__label">Wishlist</span>
          
            </div>
          
           <div className="header__actions__item" onClick={() => {navigate('./bag'); setFooter(false);}}>
             <span className="header__actions__item__icon">
              <PiHandbagLight />
            </span>
            <span className="header__actions__item__label">Bag</span>
           </div>
          
        </div>
       </div>
      }
     
      
    </header>
  );
};

export default Header;

// classname for links in nav :- header__nav__link, 
// for logo:-                   header__logo,
// in header_actions:-           header__actions__item
