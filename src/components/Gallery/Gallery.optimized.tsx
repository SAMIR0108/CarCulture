import { FC, useState, useMemo } from "react";
import { motion } from "framer-motion";
import SwiperCarousel from "../shared/SwiperCarousel";
import Card from "../shared/Card";
import FilterTabs from "../shared/FilterTabs";
import {
  fadeInVariants,
  staggerContainer,
  staggerItem,
  viewport,
} from "../../utils/animations";
import { SERVICE_BREAKPOINTS } from "../../utils/constants";
import {
  galleryHero,
  beforeAfterGallery,
  galleryImages,
  galleryFilters,
} from "./data";
import "./Gallery.css";

const Gallery: FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[0] | null
  >(null);

  // Memoized filtered images for performance
  const filteredImages = useMemo(() => {
    return galleryImages.filter((image) => {
      if (activeFilter === "All") return true;
      return image.category === activeFilter;
    });
  }, [activeFilter]);

  // Memoized filter count function
  const getFilterCount = useMemo(() => {
    return (filter: string) => {
      if (filter === "All") return galleryImages.length;
      return galleryImages.filter((image) => image.category === filter).length;
    };
  }, []);

  // Handle filter change with smooth transition
  const handleFilterChange = (filter: string) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
  };

  // Before & After carousel items
  const beforeAfterItems = beforeAfterGallery.map((item, index) => (
    <Card key={index} variant="before-after" hover>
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
      <div className="card-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </Card>
  ));

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={fadeInVariants}
        >
          <h1>{galleryHero.title}</h1>
          <p>{galleryHero.subtitle}</p>
        </motion.div>
      </section>

      {/* Before & After Section */}
      <section className="before-after-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeInVariants}
          >
            <h2>Before & After</h2>
            <p>See the transformation our services deliver</p>
          </motion.div>

          <SwiperCarousel
            className="before-after-swiper"
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={SERVICE_BREAKPOINTS}
            centeredSlides={true}
          >
            {beforeAfterItems}
          </SwiperCarousel>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-main">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeInVariants}
          >
            <h2>Gallery</h2>
            <p>Browse our complete portfolio</p>
          </motion.div>

          <FilterTabs
            filters={galleryFilters}
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            showCount={true}
            getCount={getFilterCount}
          />

          {/* Gallery Grid */}
          <motion.div
            className="gallery-grid fade-in"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={`${activeFilter}-${index}`}
                variants={staggerItem}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card
                  variant="gallery"
                  hover
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="card-image">
                    <img
                      src={image.url}
                      alt={image.title}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&crop=center";
                      }}
                    />
                  </div>
                  <div className="card-overlay">
                    <h3>{image.title}</h3>
                    <p>Click to view</p>
                    {image.category && (
                      <span className="category-tag">{image.category}</span>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* No Results Message */}
          {filteredImages.length === 0 && (
            <motion.div
              className="no-results"
              initial="hidden"
              animate="visible"
              variants={fadeInVariants}
            >
              <p>No images found for "{activeFilter}" category.</p>
              <button
                className="btn btn-outline"
                onClick={() => setActiveFilter("All")}
              >
                Show All Images
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="lightbox-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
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
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Gallery;
