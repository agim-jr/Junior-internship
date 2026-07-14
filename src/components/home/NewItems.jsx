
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

  setTimeout(() => {
    const apiData = [
        {
          id: 1,
          authorId: 83937449,
          authorImage: "https://nft-place.web.app/static/media/author-1.04ee784f53cbe427d362.jpg",
          nftImage: "https://nft-place.web.app/static/media/static-1.0299eed903ee71c8c953.jpg",
          nftId: 10147817,
          title: "Pinky Ocean",
          price: 5.07,
          likes: 69,
          expiryDate: 1783795380578
        },
        {
          id: 2,
          authorId: 55757699,
          authorImage: "https://i.pravatar.cc/150?img=2",
          nftImage: "https://nft-place.web.app/static/media/static-2.f38fe0e74860176d8f2d.jpg",
          nftId: 92975188,
          title: "Deep Sea Phantasy",
          price: 0.17,
          likes: 99,
          expiryDate: null
        },
        {
          id: 3,
          authorId: 31906377,
          authorImage: "https://i.pravatar.cc/150?img=3",
          nftImage: "https://nft-place.web.app/static/media/static-3.8f1e89373de1274fe9c6.jpg",
          nftId: 36454855,
          title: "Rainbow Style",
          price: 0.18,
          likes: 17,
          expiryDate: null
        },
        {
          id: 4,
          authorId: 72378156,
          authorImage: "https://nft-place.web.app/static/media/author-12.2c9959c4700359b29013.jpg",
          nftImage: "https://nft-place.web.app/static/media/static-4.0e2c391686fc6defcfd9.jpg",
          nftId: 73929460,
          title: "Two Tigers",
          price: 0.77,
          likes: 16,
          expiryDate: 1783788180578
        },
        {
          id: 5,
          authorId: 18556210,
          authorImage: "https://i.pravatar.cc/150?img=5",
          nftImage: "https://nft-place.web.app/static/media/anim-4.bd2eb7744a130b2636b4.webp",
          nftId: 85957417,
          title: "The Truth",
          price: 0.27,
          likes: 14,
          expiryDate: 1783791660578
        },
        {
          id: 6,
          authorId: 73855012,
          authorImage: "https://i.pravatar.cc/150?img=6",
          nftImage: "https://nft-place.web.app/static/media/anim-1.9c59fdcaaf5f707e9d00.webp",
          nftId: 76653783,
          title: "USA Wordmation",
          price: 1.07,
          likes: 42,
          expiryDate: null
        },
        {
          id: 7,
          authorId: 49986179,
          authorImage: "https://i.pravatar.cc/150?img=7",
          nftImage: "https://nft-place.web.app/static/media/anim-2.ac14b55e98709d64198c.webp",
          nftId: 47385159,
          title: "Running Puppets",
          price: 0.37,
          likes: 74,
          expiryDate: 1783796460578
        },
        {
          id: 8,
          authorId: 38475639,
          authorImage: "https://i.pravatar.cc/150?img=8",
          nftImage: "https://nft-place.web.app/static/media/anim-3.f62beceb8ddbe7c45dd4.webp",
          nftId: 29485763,
          title: "Loop Donut",
          price: 0.55,
          likes: 25,
          expiryDate: 1783799940578
        }
      ];
      setItems(apiData);
      setLoading(false);
    }, 2000);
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

    return <div className="de_countdown">{timeLeft}</div>;
  };


  const SkeletonCard = () => (
    <div style={{ margin: '0 10px' }}>
      <div className="nft__item">
        <div className="skeleton skeleton-circle" style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          position: 'absolute',
          top: '10px',
          left: '10px',
          zIndex: 1
        }}></div>
        <div className="skeleton skeleton-text" style={{
          width: '80px',
          height: '30px',
          borderRadius: '4px',
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 1
        }}></div>
        <div className="skeleton skeleton-image" style={{
          width: '100%',
          height: '300px',
          borderRadius: '10px',
          marginBottom: '15px'
        }}></div>
        <div className="skeleton skeleton-text" style={{
          width: '70%',
          height: '20px',
          borderRadius: '4px',
          marginBottom: '10px'
        }}></div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div className="skeleton skeleton-text" style={{
            width: '40%',
            height: '15px',
            borderRadius: '4px'
          }}></div>
          <div className="skeleton skeleton-text" style={{
            width: '30%',
            height: '15px',
            borderRadius: '4px'
          }}></div>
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
            /* Skeleton Loading Animation */
            .skeleton {
              background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
              background-size: 200% 100%;
              animation: loading 1.5s infinite;
            }

            @keyframes loading {
              0% {
                background-position: 200% 0;
              }
              100% {
                background-position: -200% 0;
              }
            }

            /* Carousel Arrow Styles */
            .slick-prev, .slick-next {
              background: #8364e2 !important;
              border-radius: 50%;
              width: 40px !important;
              height: 40px !important;
              z-index: 1;
            }

            .slick-prev:hover, .slick-next:hover {
              background: #6c4fd6 !important;
            }

            .slick-prev:before, .slick-next:before {
              font-size: 30px;
              color: white !important;
            }

            .slick-prev {
              left: -50px !important;
            }

            .slick-next {
              right: -50px !important;
            }

            /* Fix carousel spacing */
            .slick-slide > div {
              margin: 0 10px;
            }

            .slick-list {
              margin: 0 -10px;
            }
          `}</style>

          <div className="col-lg-12">
            {loading ? (
              <div style={{ display: 'flex', gap: '20px' }}>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : (
              <Slider {...settings}>
                {items.map((item) => (
                  <div
  key={item.id}
  data-aos="fade-up"
  data-aos-delay={items.indexOf(item) * 100}
>
                    <div className="nft__item">
                      {/* Author Profile Picture */}
                      <div className="author_list_pp">
                        <Link
                          to="/author"
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          title={`Creator: ${item.authorId}`}
                        >
                          <img className="lazy" src={item.authorImage} alt="" />
                          <i className="fa fa-check"></i>
                        </Link>
                      </div>

                      <CountdownTimer expiryDate={item.expiryDate} />

                      <div className="nft__item_wrap">
                        <div className="nft__item_extra">
                          <div className="nft__item_buttons">
                            <button>Buy Now</button>
                            <div className="nft__item_share">
                              <h4>Share</h4>
                              <a href="" target="_blank" rel="noreferrer">
                                <i className="fa fa-facebook fa-lg"></i>
                              </a>
                              <a href="" target="_blank" rel="noreferrer">
                                <i className="fa fa-twitter fa-lg"></i>
                              </a>
                              <a href="">
                                <i className="fa fa-envelope fa-lg"></i>
                              </a>
                            </div>
                          </div>
                        </div>

                        <Link to="/item-details">
                          <img
                            src={item.nftImage}
                            className="lazy nft__item_preview"
                            alt={item.title}
                          />
                        </Link>
                      </div>

                      <div className="nft__item_info">
                        <Link to="/item-details">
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
                ))}
              </Slider>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
