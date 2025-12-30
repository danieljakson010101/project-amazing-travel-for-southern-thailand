import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../Common/Loader";
import "./Attraction.css";

const ViewAttraction = () => {
  const [attraction, setAttraction] = useState({
    name: "",
    description: "",
    imageUrl: "",
    rating: 0,
    entranceFee: 0,
    location: {},
    category: {}
  });
  
  const [reviews, setReviews] = useState([]);
  const [travelTips, setTravelTips] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const getAttractionApi = "https://cuddly-waddle-g4wx57x4xgqgh6rr-8080.app.github.dev/attractions";
  const getReviewsApi = "https://cuddly-waddle-g4wx57x4xgqgh6rr-8080.app.github.dev/reviews";
  const getTravelTipsApi = "https://cuddly-waddle-g4wx57x4xgqgh6rr-8080.app.github.dev/traveltips";

  useEffect(() => {
    getAttraction();
    getReviews();
    getTravelTips();
  }, []);

  const getAttraction = () => {
    setIsLoading(true);
    axios
      .get(getAttractionApi.concat("/") + id)
      .then((response) => {
        setAttraction(response.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setIsLoading(false);
      });
  };

  const getReviews = () => {
    axios
      .get(getReviewsApi)
      .then((response) => {
        // Filter reviews for this attraction
        const attractionReviews = response.data.filter(
          review => review.attraction && review.attraction.id === parseInt(id)
        );
        setReviews(attractionReviews);
      })
      .catch((err) => {
        console.log("Error fetching reviews:", err);
      });
  };

  const getTravelTips = () => {
    axios
      .get(getTravelTipsApi)
      .then((response) => {
        // Filter travel tips for this attraction
        const attractionTips = response.data.filter(
          tip => tip.attraction && tip.attraction.id === parseInt(id)
        );
        setTravelTips(attractionTips);
      })
      .catch((err) => {
        console.log("Error fetching travel tips:", err);
      });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star text-warning"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-warning"></i>);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-warning"></i>);
    }
    return stars;
  };

  const getTipIcon = (tipType) => {
    switch(tipType?.toLowerCase()) {
      case 'transportation':
        return 'fa-bus';
      case 'best time':
        return 'fa-clock';
      case 'safety':
        return 'fa-shield-alt';
      case 'accommodation':
        return 'fa-hotel';
      case 'cultural':
        return 'fa-landmark';
      case 'activity':
        return 'fa-hiking';
      default:
        return 'fa-info-circle';
    }
  };

  const getTipColor = (tipType) => {
    switch(tipType?.toLowerCase()) {
      case 'transportation':
        return '#3498db';
      case 'best time':
        return '#e74c3c';
      case 'safety':
        return '#e67e22';
      case 'accommodation':
        return '#9b59b6';
      case 'cultural':
        return '#1abc9c';
      case 'activity':
        return '#f39c12';
      default:
        return '#667eea';
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="alert alert-danger m-5" role="alert">
        <h4 className="alert-heading">Error!</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="view-attraction-container">
      <button 
        className="btn btn-secondary mb-4"
        onClick={() => navigate('/list-attraction')}
      >
        <i className="fas fa-arrow-left"></i> Back to List
      </button>

      <div className="view-card">
        <div className="row g-0">
          <div className="col-md-5">
            <div className="view-image-container">
              <img
                src={attraction.imageUrl || "https://via.placeholder.com/600x400?text=No+Image"}
                alt={attraction.name}
                className="img-fluid"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/600x400?text=No+Image";
                }}
              />
              <div className="view-category-badge">
                {attraction.category?.name || "Uncategorized"}
              </div>
            </div>
          </div>
          
          <div className="col-md-7">
            <div className="view-card-body">
              <h1 className="view-title">{attraction.name}</h1>
              
              <div className="view-rating mb-3">
                {attraction.rating ? (
                  <>
                    {renderStars(attraction.rating)}
                    <span className="ms-2 fs-5">({attraction.rating} / 5)</span>
                  </>
                ) : (
                  <span className="text-muted">No rating yet</span>
                )}
              </div>

              <div className="view-info-grid">
                <div className="info-box">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <strong>Location</strong>
                    <p>{attraction.location?.province}, {attraction.location?.district}</p>
                    <small className="text-muted">{attraction.location?.region}</small>
                  </div>
                </div>

                <div className="info-box">
                  <i className="fas fa-ticket-alt"></i>
                  <div>
                    <strong>Entrance Fee</strong>
                    <p className="fee-amount">
                      {attraction.entranceFee === 0 
                        ? "Free Entry" 
                        : `${attraction.entranceFee} THB`}
                    </p>
                  </div>
                </div>

                <div className="info-box">
                  <i className="fas fa-tag"></i>
                  <div>
                    <strong>Category</strong>
                    <p>{attraction.category?.name}</p>
                    <small className="text-muted">{attraction.category?.description}</small>
                  </div>
                </div>
              </div>

              <div className="view-description">
                <h4><i className="fas fa-info-circle"></i> Description</h4>
                <p>{attraction.description}</p>
              </div>

              <div className="view-actions">
                <button 
                  className="btn btn-custom"
                  onClick={() => navigate(`/edit-attraction/${attraction.id}`)}
                >
                  <i className="fas fa-edit"></i> Edit Attraction
                </button>
                <button 
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/list-attraction')}
                >
                  <i className="fas fa-list"></i> View All Attractions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Travel Tips Section */}
      {travelTips.length > 0 && (
        <div className="travel-tips-section mt-4">
          <h2 className="section-title">
            <i className="fas fa-lightbulb"></i> Travel Tips
          </h2>
          <div className="row g-3">
            {travelTips.map((tip) => (
              <div key={tip.id} className="col-md-6">
                <div className="tip-card" style={{borderLeftColor: getTipColor(tip.tipType)}}>
                  <div className="tip-header">
                    <i className={`fas ${getTipIcon(tip.tipType)}`} style={{color: getTipColor(tip.tipType)}}></i>
                    <div>
                      <h5 className="tip-title">{tip.tipTitle}</h5>
                      <span className="tip-type-badge" style={{backgroundColor: getTipColor(tip.tipType)}}>
                        {tip.tipType}
                      </span>
                    </div>
                  </div>
                  <p className="tip-content">{tip.tipContent}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <div className="reviews-section mt-4">
          <h2 className="section-title">
            <i className="fas fa-comments"></i> Reviews ({reviews.length})
          </h2>
          <div className="reviews-container">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="reviewer-info">
                    <div className="reviewer-avatar">
                      {review.reviewerName?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h5 className="reviewer-name">{review.reviewerName}</h5>
                      <div className="review-rating">
                        {renderStars(review.rating)}
                        <span className="ms-2">({review.rating}/5)</span>
                      </div>
                    </div>
                  </div>
                  <small className="review-date text-muted">
                    {new Date(review.reviewDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </small>
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewAttraction;