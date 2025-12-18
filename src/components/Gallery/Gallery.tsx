import { FC, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Gallery.css";
import {
  galleryHero,
  beforeAfterGallery,
  galleryImages,
  galleryFilters,
} from "./data";

const Gallery: FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[0] | null
  >(null);
  const [isFiltering, setIsFiltering] = useState(false);

  // Filter images based on active filter
  const filteredImages = galleryImages.filter((image) => {
    if (activeFilter === "All") return true;
    return image.category === activeFilter;
  });

  // Handle filter change with smooth transition
  const handleFilterChange = (filter: string) => {
    if (filter === activeFilter) return;

    setIsFiltering(true);
    setTimeout(() => {
      setActiveFilter(filter);
      setIsFiltering(false);
    }, 150);
  };

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="hero-content">
          <h1>{galleryHero.title}</h1>
          <p>{galleryHero.subtitle}</p>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="before-after-section">
        <div className="container">
          <div className="section-header">
            <h2>Before & After</h2>
            <p>See the transformation our services deliver</p>
          </div>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="before-after-swiper"
          >
            {beforeAfterGallery.map((item, index) => (
              <SwiperSlide key={index} className="before-after-slide">
                <div className="before-after-card">
                  <div className="comparison-container">
                    <div className="before-image">
                      <img
                        src={item.before}
                        alt={`${item.title} Before`}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&crop=center";
                        }}
                      />
                      <span className="label">Before</span>
                    </div>
                    <div className="after-image">
                      <img
                        src={item.after}
                        alt={`${item.title} After`}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&crop=center";
                        }}
                      />
                      <span className="label">After</span>
                    </div>
                  </div>
                  <h3>{item.title}</h3>
                  <p
                    style={{
                      textAlign: "center",
                      color: "#999",
                      fontSize: "0.9rem",
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-main">
        <div className="container">
          <div className="section-header">
            <h2>Gallery</h2>
            <p>Browse our complete portfolio</p>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            {galleryFilters.map((filter) => (
              <button
                key={filter}
                className={`filter-tab ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => handleFilterChange(filter)}
              >
                {filter}
                {activeFilter === filter && (
                  <span className="filter-count">
                    (
                    {filter === "All"
                      ? galleryImages.length
                      : filteredImages.length}
                    )
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className={`gallery-grid ${isFiltering ? "filtering" : ""}`}>
            {filteredImages.map((image, index) => (
              <div
                key={`${activeFilter}-${index}`}
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&crop=center";
                  }}
                />
                <div className="gallery-overlay">
                  <h3>{image.title}</h3>
                  <p>Click to view</p>
                  {image.category && (
                    <span className="category-tag">{image.category}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredImages.length === 0 && (
            <div className="no-results">
              <p>No images found for "{activeFilter}" category.</p>
              <button
                className="btn btn-outline"
                onClick={() => setActiveFilter("All")}
              >
                Show All Images
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&crop=center";
              }}
            />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>Premium car care service</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
