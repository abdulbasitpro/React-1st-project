import { useState } from "react";
import "./App.css";
import Header from "./Header.jsx";
import Card from "./Card.jsx";
import Footer from "./Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <div className="card-container">
        <Card
          imageUrl="https://png.pngtree.com/png-vector/20250321/ourmid/pngtree-wireless-headphone-png-image_15830312.png"
          title="Premium Headphones"
          description="High-quality sound with noise cancellation technology."
        />
        <Card
          imageUrl="https://images.philips.com/is/image/philipsconsumer/937a29daf0ee4f2fa0a7b0c60081deb6?wid=700&hei=700&$pnglarge$"
          title="Wireless Headphones"
          description="Bluetooth connectivity with long battery life."
        />
        <Card
          imageUrl="https://zerolifestyle.co/cdn/shop/files/Blue_1_8b4b257d-f8f8-4473-9d5b-b588be9de8ae.webp?v=1747124264&width=1200"
          title="Gaming Headset"
          description="Surround sound for immersive gaming experience."
        />
        <Card
          imageUrl="https://uk.kef.com/cdn/shop/files/pdt-nothing1-white-stn-pks01.png?v=1751352010&width=1024"
          title="Studio Headphones"
          description="Professional-grade headphones for audio production."
        />
        <Card
          imageUrl="https://appleman.pk/cdn/shop/products/Model-P9-Headphone-5.jpg?v=1667811930"
          title="Sports Earphones"
          description="Sweat-resistant and secure fit for active lifestyle."
        />
        <Card
          imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuo_aOP1Xr4rbRYRFNoy_cnqCC7MMqZa4_oQ&s"
          title="Noise Cancelling Headphones"
          description="Block out external noise for focused listening."
        />
        <Card
          imageUrl="https://www.boat-lifestyle.com/cdn/shop/products/main2_b66dce6b-710d-49cb-9d1c-2bc8c9c0ab15_600x.png?v=1645698328"
          title="Foldable Headphones"
          description="Compact design for easy portability."
        />
        <Card
          imageUrl="https://audionic.co/cdn/shop/files/White3.png?v=1754894358&width=1080"
          title="Retro Headphones"
          description="Vintage style with modern sound quality."
        />
        <Card
          imageUrl="https://blaupunktaudio.in/cdn/shop/files/bh41-bluetooth-wireless-over-ear-headphone-black-.0.1.jpg?v=1754817500"
          title="Retro Headphones"
          description="Vintage style with modern sound quality."
        />
      </div>
      <Footer />
    </>
  );
}

export default App;
