import React, { useState } from 'react'
import './Nav.css'
import fkheader from 'C:/Users/lingu/OneDrive/Documents/Flipkart/Flipkart/src/assets/fkheaderlogo_exploreplus-44005d.svg'
import Mobiles from 'C:/Users/lingu/OneDrive/Documents/Flipkart/Flipkart/src/assets/Mobiles&tablets.webp'
import Fashion from 'C:/Users/lingu/OneDrive/Documents/Flipkart/Flipkart/src/assets/Fashion.png'
import Lap from 'C:/Users/lingu/OneDrive/Documents/Flipkart/Flipkart/src/assets/Lapwith headset.jpg'
import Chair from 'C:/Users/lingu/OneDrive/Documents/Flipkart/Flipkart/src/assets/Chair.jpg'
import Teddy from 'C:/Users/lingu/OneDrive/Documents/Flipkart/Flipkart/src/assets/Teddy.png'
                  




export default function Nav({onShowLogin, onShowSignup}) {
 
    const [selectVal, setSelectVal] = useState('')

    function NavpageValue(e){
      const val=e.target.value
      if(val === 'SignIn'){
         onShowLogin()
        
      } else if(val === 'Sign Up'){
       onShowSignup()
        
      }
      setSelectVal('')
    }
    const menu=[
      {
        image: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/e00302d428f5c7be.png?q=100",
        title: "Minutes"
      },
      {
        image: Mobiles,
        title: "Mobiles"
      },
       {
        image: Fashion,
        title: "Fashion"
      },
      {
       image:Lap,
       title: "Electronics"
      },
      {
        image:Chair,
        title:"Furniture"
      },
      {
        image: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/e90944802d996756.jpg?q=100",
        title: "TVs & Appliances "
      },
      {
        image: "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/3c647c2e0d937dc5.png?q=100",
        title: "Flight Bookings"
      },
      {
        image: Teddy,
        title : "Beauty & Food"
      },
      {
        image : "https://rukminim1.flixcart.com/fk-p-flap/64/64/image/e730a834ad950bae.png?q=100",
        title :"Groceries"
      }
    ]

    const menu1=[
      {
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/projector/g/d/j/atom-4x-4k-hdr-projector-native-1080p-android-12-hdr10-hdmi-original-imahg8xzzsmet4zf.jpeg?q=60",
        title: "Projector",
        price:"From ₹6990"
      },
      {
        image:"https://rukminim1.flixcart.com/image/240/240/kcf4lu80/speaker/mobile-tablet-speaker/h/u/f/srs-xb23-sony-original-imaftk66vjxp86h5.jpeg?q=60",
        title:"Best Selling Mobile S....",
        price:"From ₹499*"
      },
      {
        image:"https://rukminim1.flixcart.com/image/240/240/xif0q/monitor/g/9/9/-original-imahbk3vrnvhvhrn.jpeg?q=60",
        title:"Monitors",
        price:"From ₹6599"
      },
      {
        image: "https://rukminim1.flixcart.com/image/240/240/xif0q/monitor/w/8/u/-original-imahafudnzwzy7hv.jpeg?q=60",
        title: "Monitor",
        price:"From ₹8279"
      },
      {
        image:"https://rukminim1.flixcart.com/image/240/240/xif0q/dslr-camera/i/o/c/eos-r100-24-1-eos-r100-kit-canon-original-imagqeydhsxgacxp.jpeg?q=60",
        title:"Top Mirrorless Came...",
        price:"Shop Now!"
      },
      {
        image:"https://rukminim1.flixcart.com/image/240/240/xif0q/smartwatch/5/v/s/-original-imagxrhetgfuebnn.jpeg?q=60",
        title:"Fastrack Smartwatc...",
        price:"From ₹1,399"
      }
    ]
    const menu2=[
      {
        image:"https://rukminim2.flixcart.com/image/420/420/xif0q/shoe/v/i/c/9-fc-shocks-9-hotstyle-green-white-original-imahgf7hwguy2wfg.jpeg?q=60",
        title:"Men's Sports Shoes",
        offer:"Min. 70% Off"
      },
      {image:"https://rukminim2.flixcart.com/image/420/420/xif0q/watch/a/y/6/1-2212-rls-boys-girls-original-imahhp2yzpa7gvxy.jpeg?q=60",
        title:"Wrist Watches",
        offer:"Min. 90% Off"
      },
        {image:"https://rukminim2.flixcart.com/image/420/420/xif0q/rucksack/0/8/k/travel-trekking-mountaineering-bag-rucksack-70-l-black-13-trk-original-imah8gd4vhknhsnt.jpeg?q=60",
        title:"Laptop bags",
        offer:"Min. 70% Off"
      },
        {image:"https://rukminim2.flixcart.com/image/420/420/xif0q/slipper-flip-flop/g/e/c/9-375bg-375bk-375gr-375gry-footup-beige-black-green-grey-original-imahgrtguyzgnh2d.jpeg?q=60",
        title:"Men's Slippers & Flip Flops",
        offer:"Min. 70% Off"
      }
    ]
  return (<>
<nav className='html'>
    <div className='Nav'>
        <img src={fkheader} className='fkheader'/>
        <input placeholder=" 🔍Search for Products, Brands and More" id='Search' />
       
              
            
            
             <button className='Seller'>
          <i class="fa-solid fa-shop" ></i>
<span >Become a Seller</span>
        </button>
            <button className='Cart' >
              <i className='fa fa-shopping-cart' style={{paddingRight:'5px',background:'none'}}/>
              <span className='cart-text'>Cart</span>
              <span className='cart-badge'>0</span>
            </button>

            <select className='Logindropdown' value={selectVal} onChange={NavpageValue}>
              <option value='' disabled>--Select--</option>
              <option value="SignIn">Sign In</option>
              <option value="Sign Up">Sign Up</option>
            </select>
    
    </div></nav>

    <div className='Electronics'>
    
      {menu.map((item,index) =>(
        <div key={index}>
        
          <img src={item.image} className='p1'/>
          <h4>{item.title}</h4>
        </div> 
      ))}
    </div>
    
<div className='menu1'>

      {menu1.map((item,index)=> (
        <div key={index} className='p2'>
          
          <img src={item.image}/>
          <h4 style={{backgroundColor:'white'}}>{item.title}</h4>
          <h4 style={{backgroundColor:'white'}}>{item.price}</h4>

        </div>
      )
      )}
</div>
<div>
  <img src='https://rukminim2.flixcart.com/www/540/720/promos/26/09/2023/6c3c5fe2-c236-4fa2-8d97-595e1e01da01.jpg?q=60' className='ad'/>
</div>
<div className='menu2'>
  <h2>Fashion's Top Deals</h2>
  {menu2.map((item,index) =>(
    <div key={index} className='menu222'>
      <img src={item.image}/>
      <h3>{item.title}</h3>
      <span className='offer'>{item.offer}</span>
    </div>
  ))}
</div>
    </>

  )
}
