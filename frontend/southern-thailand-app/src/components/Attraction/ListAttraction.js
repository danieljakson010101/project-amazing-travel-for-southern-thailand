import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Loader from "../Common/Loader";
import "./Attraction.css";

const ListAttraction = () => {
  const showAttractionApi = "https://cuddly-waddle-g4wx57x4xgqgh6rr-8080.app.github.dev/attractions";
  
  const [attractions, setAttractions] = useState([]);
  const [filteredAttractions, setFilteredAttractions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this attraction?")) {
      setIsLoading(true);
      try {
        const response = await fetch(showAttractionApi.concat("/") + id, {
          method: "DELETE",
        });
        if (!response.ok) {
          throw new Error("Failed to delete item");
        }
        setAttractions(attractions.filter((item) => item.id !== id));
        setFilteredAttractions(filteredAttractions.filter((item) => item.id !== id));
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    
    if (value === "") {
      setFilteredAttractions(attractions);
    } else {
      const filtered = attractions.filter(attraction =>
        attraction.name.toLowerCase().includes(value.toLowerCase()) ||
        attraction.description.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredAttractions(filtered);
    }
  };

  useEffect(() => {
    getAttractions();
  }, []);

  const getAttractions = () => {
    setIsLoading(true);
    axios
      .get(showAttractionApi)
      .then((res) => {
        setAttractions(res.data);
        setFilteredAttractions(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setIsLoading(false);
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
    <div className="attractions-list-container">
      <div className="list-header">
        <h1><i className="fas fa-map-marked-alt"></i> Southern Thailand Attractions</h1>
        <p className="lead">Discover amazing places to visit</p>
      </div>

      <div className="search-bar-container">
        <div className="input-group mb-4">
          <span className="input-group-text">
            <i className="fas fa-search"></i>
          </span>
          <input
            type="text"
            className="form-control custom-input"
            placeholder="Search attractions by name or description..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </div>

      {filteredAttractions.length === 0 ? (
        <div className="no-attractions">
          <i className="fas fa-map-marked-alt fa-5x mb-3"></i>
          <h3>No attractions found</h3>
          <p>Try searching for something else or add a new attraction!</p>
          <Link to="/create-attraction" className="btn btn-custom">
            <i className="fas fa-plus"></i> Add Attraction
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {filteredAttractions.map((attraction) => (
            <div key={attraction.id} className="col-md-6 col-lg-4">
              <div className="attraction-card">
                <div className="card-image-container">
                  <img
                    src={attraction.imageUrl || "https://via.placeholder.com/400x250?text=No+Image"}
                    alt={attraction.name}
                    className="card-img-top"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x250?text=No+Image";
                    }}
                  />
                  <div className="card-badge">
                    {attraction.category?.name || "Uncategorized"}
                  </div>
                </div>
                
                <div className="card-body">
                  <h5 className="card-title">{attraction.name}</h5>
                  
                  <div className="card-rating mb-2">
                    {attraction.rating ? (
                      <>
                        {renderStars(attraction.rating)}
                        <span className="ms-2">({attraction.rating})</span>
                      </>
                    ) : (
                      <span className="text-muted">No rating yet</span>
                    )}
                  </div>

                  <p className="card-text">
                    {attraction.description?.substring(0, 100)}
                    {attraction.description?.length > 100 ? "..." : ""}
                  </p>

                  <div className="card-info">
                    <div className="info-item">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>{attraction.location?.province || "Unknown"}</span>
                    </div>
                    <div className="info-item">
                      <i className="fas fa-ticket-alt"></i>
                      <span>
                        {attraction.entranceFee === 0 
                          ? "Free" 
                          : `${attraction.entranceFee} THB`}
                      </span>
                    </div>
                  </div>

                  <div className="card-actions">
                    <Link 
                      to={`/view-attraction/${attraction.id}`} 
                      className="btn btn-sm btn-outline-primary"
                    >
                      <i className="fas fa-eye"></i> View
                    </Link>
                    <Link 
                      to={`/edit-attraction/${attraction.id}`} 
                      className="btn btn-sm btn-outline-warning"
                    >
                      <i className="fas fa-edit"></i> Edit
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(attraction.id)}
                    >
                      <i className="fas fa-trash"></i> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="results-count mt-4">
        <p className="text-center text-muted">
          Showing {filteredAttractions.length} of {attractions.length} attractions
        </p>
      </div>
    </div>
  );
};

export default ListAttraction;