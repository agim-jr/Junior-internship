import React, { useState, useEffect } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";
import axios from "axios";

const Author = () => {
  const [authorData, setAuthorData] = useState({
    address: "",
    authorImage: "",
    authorName: "",
    followers: "",
    nftCollection: [],
    tag: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const { authorId } = useParams();

  async function fetchAuthor() {
    const { data } = await axios.get(
      `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`,
    );
    setAuthorData({ ...data });
    setIsLoading(false);
  }

  useEffect(() => {
    fetchAuthor();
  }, [authorId]);

  const handleFollowToggle = () => {
    if (!authorData) return;

    const newFollowStatus = !isFollowing;
    setIsFollowing(newFollowStatus);
    setFollowerCount((prev) => (newFollowStatus ? prev + 1 : prev - 1));
    localStorage.setItem(`follow_${authorId}`, JSON.stringify(newFollowStatus));
  };

  const handleCopyAddress = () => {
    if (authorData?.address) {
      navigator.clipboard.writeText(authorData.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                {isLoading ? (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <div
                          style={{
                            width: "150px",
                            height: "150px",
                            borderRadius: "50%",
                            backgroundColor: "#e0e0e0",
                            animation: "pulse 1.5s ease-in-out infinite",
                          }}
                        ></div>
                        <div className="profile_name">
                          <div
                            style={{
                              width: "200px",
                              height: "24px",
                              backgroundColor: "#e0e0e0",
                              marginBottom: "10px",
                              marginTop: "10px",
                              borderRadius: "4px",
                              animation: "pulse 1.5s ease-in-out infinite",
                            }}
                          ></div>
                          <div
                            style={{
                              width: "120px",
                              height: "16px",
                              backgroundColor: "#e0e0e0",
                              marginBottom: "10px",
                              borderRadius: "4px",
                              animation: "pulse 1.5s ease-in-out infinite",
                            }}
                          ></div>
                          <div
                            style={{
                              width: "400px",
                              height: "16px",
                              backgroundColor: "#e0e0e0",
                              borderRadius: "4px",
                              animation: "pulse 1.5s ease-in-out infinite",
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div
                          style={{
                            width: "100px",
                            height: "20px",
                            backgroundColor: "#e0e0e0",
                            marginBottom: "10px",
                            borderRadius: "4px",
                            animation: "pulse 1.5s ease-in-out infinite",
                          }}
                        ></div>
                        <div
                          style={{
                            width: "100px",
                            height: "40px",
                            backgroundColor: "#e0e0e0",
                            borderRadius: "4px",
                            animation: "pulse 1.5s ease-in-out infinite",
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ) : authorData ? (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <img
                          src={authorData.authorImage}
                          alt={authorData.authorName}
                        />
                        <i className="fa fa-check"></i>
                        <div className="profile_name">
                          <h4>
                            {authorData.authorName}
                            <span className="profile_username">
                              @{authorData.tag}
                            </span>
                            <span id="wallet" className="profile_wallet">
                              {authorData.address}
                            </span>
                            <button
                              id="btn_copy"
                              title="Copy Text"
                              onClick={handleCopyAddress}
                            >
                              {copied ? "Copied!" : "Copy"}
                            </button>
                          </h4>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          {followerCount} followers
                        </div>
                        <button
                          className="btn-main"
                          onClick={handleFollowToggle}
                          style={{
                            backgroundColor: isFollowing ? "#6c757d" : "",
                          }}
                        >
                          {isFollowing ? "Unfollow" : "Follow"}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>No author data available</div>
                )}
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems
                    authorData={authorData}
                    isLoading={isLoading}
                    authorId={authorId} 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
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
};

export default Author;
