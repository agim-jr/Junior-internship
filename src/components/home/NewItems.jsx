
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AOS from "aos";

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });

    // Fetching the real data from the API
    fetch("https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching new items:", err);
        setLoading(false);
      });
  }, []);

  const CountdownTimer = ({ expiryDate }) => {
    const [timeLeft, setTimeLeft] = useState("");

    useEffect(() => {
      if (!expiryDate) return;

      const calculateTimeLeft = () => {
        const difference = expiryDate - Date.now();

        if (difference > 0) {
          const hours = Math.floor(difference / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
        } else {
          setTimeLeft("Expired");
        }
      };

      calculateTimeLeft();
      const timer = setInterval(calculateTimeLeft, 1000);

      return () => clearInterval(timer);
    }, [expiryDate]);

    if (!expiryDate) return null;

    // Optional: Return a different UI for expired items
    if (timeLeft === "Expired") {
      return <div className="de_countdown">Auction Ended</div>;
    }

    return <div className="de_countdown">{timeLeft}</div>;
  };

  const SkeletonCard = () => (
    <div style={{ margin: '0 10px' }}>
      <div className="nft__item" style={{ height: '400px' }}>
        <div className="skeleton skeleton-circle" style={{ width: '50px', height: '50px', borderRadius: '50%', position: 'absolute', top: '10px', left: '10px', zIndex: 1 }}></div>
        <div className="skeleton skeleton-text" style={{ width: '80px', height: '30px', borderRadius: '4px', position: 'absolute', top: '10px', right: '10px', zIndex: 1 }}></div>
        <div className="skeleton skeleton-image" style={{ width: '100%', height: '300px', borderRadius: '10px', marginBottom: '15px' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '70%', height: '20px', borderRadius: '4px', marginBottom: '10px' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="skeleton skeleton-text" style={{ width: '40%', height: '15px', borderRadius: '4px' }}></div>
          <div className="skeleton skeleton-text" style={{ width: '30%', height: '15px', borderRadius: '4px' }}></div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-down">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          <style>{`
            .skeleton { background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); background-size: 200% 100%; animation: loading 1.5s infinite; }
            @keyframes loading { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
            .slick-prev, .slick-next { background: #8364e2 !important; border-radius: 50%; width: 40px !important; height: 40px !important; z-index: 1; }
            .slick-prev:hover, .slick-next:hover { background: #6c4fd6 !important; }
            .slick-prev:before, .slick-next:before { font-size: 30px; color: white !important; }
            .slick-prev { left: -50px !important; }
            .slick-next { right: -50px !important; }
            .slick-slide > div { margin: 0 10px; }
            .slick-list { margin: 0 -10px; }
          `}</style>

          <div className="col-lg-12">
            <Slider {...settings}>
              {loading
                ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
                : items.map((item) => (
                  <div key={item.id} data-aos="fade-up">
                    <div className="nft__item">
                      <div className="author_list_pp">
                        <Link to={`/author/${item.authorId}`} title={`Creator: ${item.authorId}`}>
                          <img className="lazy" src={item.authorImage} alt="" />
                          <i className="fa fa-check"></i>
                        </Link>
                      </div>

                      <CountdownTimer expiryDate={item.expiryDate} />

                      <div className="nft__item_wrap">
                        <Link to={`/item-details/${item.nftId}`}>
                          <img src={item.nftImage} className="lazy nft__item_preview" alt={item.title} />
                        </Link>
                      </div>

                      <div className="nft__item_info">
                        <Link to={`/item-details/${item.nftId}`}>
                          <h4>{item.title}</h4>
                        </Link>
                        <div className="nft__item_price">{item.price} ETH</div>
                        <div className="nft__item_like">
                          <i className="fa fa-heart"></i>
                          <span>{item.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              }
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
