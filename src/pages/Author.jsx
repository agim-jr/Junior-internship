import React, { useState, useEffect } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";

const Author = () => {
  const [authorData, setAuthorData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const { authorId } = useParams();

  // Mock data mapped to the authorIds from NewItems.jsx
  const mockAuthors = {
    83937449: {
      "id": 1,
      "authorName": "John Doe",
      "tag": "johndoe",
      "address": "0x1234567890abcdef1234567890abcdef12345678",
      "authorImage": "https://nft-place.web.app/static/media/author-1.04ee784f53cbe427d362.jpg",
      "followers": 1250,
      "nftCollection": [
        {
          "id": 1,
          "nftImage": "https://nft-place.web.app/static/media/coll-6.05fd27315e8e537c9193.jpg",
          "nftId": 52582949,
          "title": "Papercut",
          "price": 0.29,
          "likes": 72
        },
        {
          "id": 2,
          "nftImage": "https://nft-place.web.app/static/media/coll-4.ce394fcfef6b2f9a21fe.jpg",
          "nftId": 17914494,
          "title": "Cartoonism",
          "price": 0.29,
          "likes": 234
        }
      ]
    },
    55757699: {
      "id": 2,
      "authorName": "Jane Smith",
      "tag": "janesmith",
      "address": "0xabcdef1234567890abcdef1234567890abcdef12",
      "authorImage": "https://i.pravatar.cc/150?img=2",
      "followers": 890,
      "nftCollection": [
        {
          "id": 3,
          "nftImage": "https://nft-place.web.app/static/media/coll-2.f50ac8b33595d70f28f6.jpg",
          "nftId": 85809749,
          "title": "Patternlicious",
          "price": 0.29,
          "likes": 68
        },
        {
          "id": 4,
          "nftImage": "https://nft-place.web.app/static/media/static-8.4752b2b530f628210124.jpg",
          "nftId": 31735465,
          "title": "Teal Ocean",
          "price": 0.29,
          "likes": 68
        }
      ]
    },
    31906377: {
      "id": 3,
      "authorName": "Lori Hart",
      "tag": "harttttt",
      "address": "WfdqdqwhMSxb9oW3mRo4MJrQkusV3fGFSTwaiu4wPBqMryA9DYVJCkW9n7twCffG5f5wX2sSkoDXGiZB1HPa7K7f865Kk4LqnrME",
      "authorImage": "https://nft-place.web.app/static/media/author-12.2c9959c4700359b29013.jpg",
      "followers": 3450,
      "nftCollection": [
        {
          "id": 5,
          "nftImage": "https://nft-place.web.app/static/media/anim-8.812c1bb2534fe87e08ed.webp",
          "nftId": 61059606,
          "title": "I Believe I Can Fly",
          "price": 0.62,
          "likes": 93
        },
        {
          "id": 6,
          "nftImage": "https://nft-place.web.app/static/media/anim-7.437286de724d9703d128.webp",
          "nftId": 30707713,
          "title": "This Our Story",
          "price": 0.22,
          "likes": 65
        }
      ]
    },
    72378156: {
      "id": 4,
      "authorName": "Michael Chen",
      "tag": "mikechen",
      "address": "0x9999999999999999999999999999999999999999",
      "authorImage": "https://i.pravatar.cc/150?img=4",
      "followers": 2100,
      "nftCollection": [
        {
          "id": 7,
          "nftImage": "https://nft-place.web.app/static/media/static-4.0e2c391686fc6defcfd9.jpg",
          "nftId": 73929460,
          "title": "Two Tigers",
          "price": 0.77,
          "likes": 16
        }
      ]
    },
    18556210: {
      "id": 5,
      "authorName": "Sarah Williams",
      "tag": "sarahw",
      "address": "0x8888888888888888888888888888888888888888",
      "authorImage": "https://i.pravatar.cc/150?img=5",
      "followers": 1840,
      "nftCollection": [
        {
          "id": 8,
          "nftImage": "https://nft-place.web.app/static/media/anim-4.bd2eb7744a130b2636b4.webp",
          "nftId": 85957417,
          "title": "The Truth",
          "price": 0.27,
          "likes": 14
        }
      ]
    },
    73855012: {
      "id": 6,
      "authorName": "Alex Rodriguez",
      "tag": "alexrod",
      "address": "0x7777777777777777777777777777777777777777",
      "authorImage": "https://i.pravatar.cc/150?img=6",
      "followers": 956,
      "nftCollection": [
        {
          "id": 9,
          "nftImage": "https://nft-place.web.app/static/media/anim-1.9c59fdcaaf5f707e9d00.webp",
          "nftId": 76653783,
          "title": "USA Wordmation",
          "price": 1.07,
          "likes": 42
        }
      ]
    },
    49986179: {
      "id": 7,
      "authorName": "Emma Davis",
      "tag": "emmadavis",
      "address": "0x6666666666666666666666666666666666666666",
      "authorImage": "https://i.pravatar.cc/150?img=7",
      "followers": 1560,
      "nftCollection": [
        {
          "id": 10,
          "nftImage": "https://nft-place.web.app/static/media/anim-2.ac14b55e98709d64198c.webp",
          "nftId": 47385159,
          "title": "Running Puppets",
          "price": 0.37,
          "likes": 74
        }
      ]
    },
    38475639: {
      "id": 8,
      "authorName": "James Taylor",
      "tag": "jamestaylor",
      "address": "0x5555555555555555555555555555555555555555",
      "authorImage": "https://i.pravatar.cc/150?img=8",
      "followers": 1234,
      "nftCollection": [
        {
          "id": 11,
          "nftImage": "https://nft-place.web.app/static/media/anim-3.f62beceb8ddbe7c45dd4.webp",
          "nftId": 29485763,
          "title": "Loop Donut",
          "price": 0.55,
          "likes": 25
        }
      ]
    }
  };

  useEffect(() => {
    const fetchAuthorData = async () => {
      try {
        setIsLoading(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Convert authorId from URL param (string) to number for lookup
        const authorIdNum = parseInt(authorId, 10);
        const data = mockAuthors[authorIdNum];

        if (!data) {
          console.error(`Author with ID ${authorId} not found`);
          setAuthorData(null);
          setIsLoading(false);
          return;
        }

        setAuthorData(data);
        setFollowerCount(data.followers);

        // Check if user is already following this author
        const savedFollowStatus = localStorage.getItem(`follow_${authorId}`);
        if (savedFollowStatus) {
          setIsFollowing(JSON.parse(savedFollowStatus));
        }
      } catch (error) {
        console.error("Error fetching author data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAuthorData();
  }, [authorId]);

  const handleFollowToggle = () => {
    if (!authorData) return;

    const newFollowStatus = !isFollowing;
    setIsFollowing(newFollowStatus);
    setFollowerCount(prev => newFollowStatus ? prev + 1 : prev - 1);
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
                        <div style={{
                          width: "150px",
                          height: "150px",
                          borderRadius: "50%",
                          backgroundColor: "#e0e0e0",
                          animation: "pulse 1.5s ease-in-out infinite"
                        }}></div>
                        <div className="profile_name">
                          <div style={{
                            width: "200px",
                            height: "24px",
                            backgroundColor: "#e0e0e0",
                            marginBottom: "10px",
                            marginTop: "10px",
                            borderRadius: "4px",
                            animation: "pulse 1.5s ease-in-out infinite"
                          }}></div>
                          <div style={{
                            width: "120px",
                            height: "16px",
                            backgroundColor: "#e0e0e0",
                            marginBottom: "10px",
                            borderRadius: "4px",
                            animation: "pulse 1.5s ease-in-out infinite"
                          }}></div>
                          <div style={{
                            width: "400px",
                            height: "16px",
                            backgroundColor: "#e0e0e0",
                            borderRadius: "4px",
                            animation: "pulse 1.5s ease-in-out infinite"
                          }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div style={{
                          width: "100px",
                          height: "20px",
                          backgroundColor: "#e0e0e0",
                          marginBottom: "10px",
                          borderRadius: "4px",
                          animation: "pulse 1.5s ease-in-out infinite"
                        }}></div>
                        <div style={{
                          width: "100px",
                          height: "40px",
                          backgroundColor: "#e0e0e0",
                          borderRadius: "4px",
                          animation: "pulse 1.5s ease-in-out infinite"
                        }}></div>
                      </div>
                    </div>
                  </div>
                ) : authorData ? (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <img src={authorData.authorImage} alt={authorData.authorName} />
                        <i className="fa fa-check"></i>
                        <div className="profile_name">
                          <h4>
                            {authorData.authorName}
                            <span className="profile_username">@{authorData.tag}</span>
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
                        <div className="profile_follower">{followerCount} followers</div>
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
                    authorId={authorId} // Add this line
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
