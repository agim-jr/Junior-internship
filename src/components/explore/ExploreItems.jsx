import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ExploreItems = () => {
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(8);
  const [sortBy, setSortBy] = useState("");
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    // Fetching the real data from the API
    fetch("https://us-central1-nft-cloud-functions.cloudfunctions.net/explore")
      .then((res) => res.json())
      .then((data) => {
        setNfts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching explore items:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getTimeRemaining = (expiryDate) => {
    if (!expiryDate) return null;

    const diff = expiryDate - currentTime;

    if (diff <= 0) return "Expired";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const handleSort = (e) => {
    setSortBy(e.target.value);
  };

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + 8);
  };

  const sortedNFTs = [...nfts].sort((a, b) => {
    if (sortBy === "price_low_to_high") return a.price - b.price;
    if (sortBy === "price_high_to_low") return b.price - a.price;
    if (sortBy === "likes_high_to_low") return b.likes - a.likes;
    return 0;
  });

  const displayedNFTs = sortedNFTs.slice(0, displayCount);

  const SkeletonCard = () => (
    <div className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12">
      <div className="nft__item">
        <div className="author_list_pp">
          <div className="skeleton" style={{ width: "50px", height: "50px", borderRadius: "50%" }}></div>
        </div>
        <div className="nft__item_wrap">
          <div className="skeleton" style={{ width: "100%", height: "200px" }}></div>
        </div>
        <div className="nft__item_info">
          <div className="skeleton" style={{ width: "60%", height: "20px", marginBottom: "10px" }}></div>
          <div className="skeleton" style={{ width: "30%", height: "15px" }}></div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        .skeleton {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: loading 1.5s infinite;
        }
        @keyframes loading {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      <div>
        <select id="filter-items" value={sortBy} onChange={handleSort}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {loading
        ? new Array(8).fill(0).map((_, index) => <SkeletonCard key={index} />)
        : displayedNFTs.map((nft) => (
            <div
              key={nft.id}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link to={`/author/${nft.authorId}`}>
                    <img className="lazy" src={nft.authorImage} alt="" />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>
                {nft.expiryDate && (
                  <div className="de_countdown">{getTimeRemaining(nft.expiryDate)}</div>
                )}

                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <a href="" target="_blank" rel="noreferrer"><i className="fa fa-facebook fa-lg"></i></a>
                        <a href="" target="_blank" rel="noreferrer"><i className="fa fa-twitter fa-lg"></i></a>
                        <a href=""><i className="fa fa-envelope fa-lg"></i></a>
                      </div>
                    </div>
                  </div>
                  <Link to={`/item-details/${nft.nftId}`}>
                    <img src={nft.nftImage} className="lazy nft__item_preview" alt={nft.title} />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to={`/item-details/${nft.nftId}`}>
                    <h4>{nft.title}</h4>
                  </Link>
                  <div className="nft__item_price">{nft.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{nft.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

      {displayedNFTs.length === 0 && !loading && (
        <div className="col-md-12 text-center">
          <p>No NFTs found</p>
        </div>
      )}

      {displayCount < sortedNFTs.length && (
        <div className="col-md-12 text-center">
          <button id="loadmore" className="btn-main lead" onClick={handleLoadMore} type="button">
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
