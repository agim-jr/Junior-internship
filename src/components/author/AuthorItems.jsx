import React from "react";
import { Link } from "react-router-dom";

const AuthorItems = ({ authorData, isLoading }) => {
  // Skeleton Loading Component
  const SkeletonCard = () => (
    <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12">
      <div className="nft__item">
        <div className="author_list_pp">
          <div style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            backgroundColor: "#e0e0e0",
            animation: "pulse 1.5s ease-in-out infinite"
          }}></div>
        </div>
        <div className="nft__item_wrap">
          <div style={{
            width: "100%",
            height: "250px",
            backgroundColor: "#e0e0e0",
            borderRadius: "8px",
            animation: "pulse 1.5s ease-in-out infinite"
          }}></div>
        </div>
        <div className="nft__item_info">
          <div style={{
            width: "80%",
            height: "20px",
            backgroundColor: "#e0e0e0",
            marginBottom: "10px",
            borderRadius: "4px",
            animation: "pulse 1.5s ease-in-out infinite"
          }}></div>
          <div style={{
            width: "50%",
            height: "16px",
            backgroundColor: "#e0e0e0",
            borderRadius: "4px",
            animation: "pulse 1.5s ease-in-out infinite"
          }}></div>
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="de_tab_content">
        <div className="tab-1">
          <div className="row">
            {new Array(8).fill(0).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </div>
        <style>{`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
        `}</style>
      </div>
    );
  }

  if (!authorData || !authorData.nftCollection || authorData.nftCollection.length === 0) {
    return (
      <div className="de_tab_content">
        <div className="tab-1">
          <div className="row">
            <div className="col-md-12">
              <p style={{ textAlign: 'center', padding: '40px 0' }}>No NFT collection available</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {authorData.nftCollection.map((nft) => (
            <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={nft.id}>
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link to={`/author/${authorData.authorId}`}>
                    <img
                      className="lazy"
                      src={authorData.authorImage}
                      alt={authorData.authorName}
                    />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>
                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer">
                          <i className="fa fa-facebook fa-lg"></i>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noreferrer">
                          <i className="fa fa-twitter fa-lg"></i>
                        </a>
                        <a href="mailto:">
                          <i className="fa fa-envelope fa-lg"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <Link to={`/item-details/${nft.nftId}`}>
                    <img
                      src={nft.nftImage}
                      className="lazy nft__item_preview"
                      alt={nft.title}
                    />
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
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
