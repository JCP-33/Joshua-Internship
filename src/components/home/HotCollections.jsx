import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import nftImage from "../../images/nftImage.jpg";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const getSlidesToShow = (width) => {
    if (width <= 760) return 1;
    if (width <= 900) return 2;
    if (width <= 1024) return 3;
    return 4;
  };

const HotCollections = () => {
  const [nft, setNFT] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slidesToShow, setSlidesToShow] = useState(() =>
    getSlidesToShow(window.innerWidth)
  );

  async function getNFTs() {
    const { data } = await axios.get(
      "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
    );
    setNFT(data);
    setLoading(false);
  }

  useEffect(() => {
    getNFTs();
    const handleResize = () => {
      setSlidesToShow(getSlidesToShow(window.innerWidth));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  console.log(nft);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 760,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="slider-container">
            <Slider {...settings}>
              {loading
                ? new Array(6).fill(null).map((_, index) => (
                    <div
                      key={index}
                    >
                      <div className="nft_coll nft__coll--skeleton">
                        <div className="nft_wrap">
                          <div className="img-fluid img__fluid--skeleton"></div>
                        </div>
                        <div className="nft_coll_pp">
                          <div className="lazy pp-coll pp__coll--skeleton" />
                          <i className="fa fa-check"></i>
                        </div>
                        <div className="nft_coll_info nft_coll_info--skeleton">
                          <div className="info__title--skeleton"></div>
                          <div className="info__code--skeleton"></div>
                        </div>
                      </div>
                    </div>
                  ))
                : nft.map((nft) => (
                    <div
                      key={nft.nftId}
                    >
                      <div className="nft_coll">
                        <div className="nft_wrap">
                          <Link to="/item-details">
                            <img
                              src={nft.nftImage}
                              className="lazy img-fluid"
                              alt=""
                            />
                          </Link>
                        </div>
                        <div className="nft_coll_pp">
                          <Link to="/author">
                            <img
                              className="lazy pp-coll"
                              src={nft.authorImage}
                              alt=""
                            />
                          </Link>
                          <i className="fa fa-check"></i>
                        </div>
                        <div className="nft_coll_info">
                          <Link to="/explore">
                            <h4>{nft.title}</h4>
                          </Link>
                          <span>ERC-{nft.code}</span>
                        </div>
                      </div>
                    </div>
                  ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
