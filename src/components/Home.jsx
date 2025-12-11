import "./Home.css";
import Product from "./Product";

const Home = () => {
  return (
    <div className="home-container">

      {/* HERO VIDEO */}
      <div className="hero">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source
            src="https://videos.ctfassets.net/pmzhtobns06n/1TwTZiv4FwhwIFv8cgiasg/beb04fda82360c5986fcbf5208c6e9be/Purple_wave_Desktop_Hero_1440x300.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-content">
          <h1>Christmas sale is on</h1>
          <p>We love it when you share a Cadbury moment!.</p>
          <button className="shop-btn">Start Shopping</button>
        </div>
      </div>


      <div className="banner">
      
        <img src="https://images.ctfassets.net/pmzhtobns06n/2zucab1BXSMzhuMBP3YFO7/97032ff8653740eaca7d96438a175133/CDM_Logo_Plain_Chunk1.png?fm=webp&q=80" alt="" width="400px" />
          <div className="banner-content">
         <h1>TREAT YOUR INBOX</h1>
         <p>Want to know about all the latest goodies from Cadbury? Sign up and you'll be the first to hear about exclusive offers, new delicious chocolate treats, gifts and more.</p>
         <button className="signup-btn" >SIGN UP</button>
         </div>
          <img
          className="banner-img right-img"
          src="https://images.ctfassets.net/pmzhtobns06n/455QrwJTCq2gHvOM2iPUBB/7052a2285f6f99e5a66c88805cd40ca1/Pieces.png?fm=webp&q=80"
          alt="pieces"
  />
      </div>
      <h2 className="heading">Featured Products</h2>
      
      <div className="product-grids">
        <Product />
      </div>

    </div>
  );
};

export default Home;
