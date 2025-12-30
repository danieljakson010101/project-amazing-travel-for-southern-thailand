import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../Common/Loader";
import "./Attraction.css";

const EditAttraction = () => {
  const [attraction, setAttraction] = useState({
    name: "",
    description: "",
    imageUrl: "",
    rating: "",
    entranceFee: "",
    location: { id: "" },
    category: { id: "" }
  });
  
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const getAttractionApi = "https://cuddly-waddle-g4wx57x4xgqgh6rr-8080.app.github.dev/attractions";

  useEffect(() => {
    getAttraction();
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

  const handleInput = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    
    if (name === "locationId") {
      setAttraction({ ...attraction, location: { id: value } });
    } else if (name === "categoryId") {
      setAttraction({ ...attraction, category: { id: value } });
    } else {
      setAttraction({ ...attraction, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const response = await fetch(getAttractionApi.concat("/") + id, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(attraction),
      });

      if (response.ok) {
        console.log('Attraction updated successfully!');
        navigate('/list-attraction');
      } else {
        console.error('Attraction update failed!');
        setError('Failed to update attraction');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="attraction-form-container">
      <div className="attraction-form-card">
        <div className="form-header">
          {error && <div className="alert alert-danger">{error}</div>}
          <h2><i className="fas fa-edit"></i> Edit Attraction</h2>
          <p className="text-muted">Update attraction details</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              <i className="fas fa-map-marker-alt"></i> Attraction Name *
            </label>
            <input
              type="text"
              className="form-control custom-input"
              id="name"
              name="name"
              value={attraction.name}
              onChange={handleInput}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              <i className="fas fa-align-left"></i> Description *
            </label>
            <textarea
              className="form-control custom-input"
              id="description"
              name="description"
              rows="4"
              value={attraction.description}
              onChange={handleInput}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="locationId" className="form-label">
                <i className="fas fa-location-arrow"></i> Location *
              </label>
              <select
                className="form-select custom-input"
                id="locationId"
                name="locationId"
                value={attraction.location?.id || ""}
                onChange={handleInput}
                required
              >
                <option value="">Select Location</option>
                <option value="1">Phuket - Mueang Phuket</option>
                <option value="2">Krabi - Ao Nang</option>
                <option value="3">Surat Thani - Ko Samui</option>
                <option value="4">Phang Nga - Takua Pa</option>
                <option value="5">Trang - Mueang Trang</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="categoryId" className="form-label">
                <i className="fas fa-tag"></i> Category *
              </label>
              <select
                className="form-select custom-input"
                id="categoryId"
                name="categoryId"
                value={attraction.category?.id || ""}
                onChange={handleInput}
                required
              >
                <option value="">Select Category</option>
                <option value="1">Beach</option>
                <option value="2">Temple</option>
                <option value="3">National Park</option>
                <option value="4">Island</option>
                <option value="5">Cultural Site</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="imageUrl" className="form-label">
              <i className="fas fa-image"></i> Image URL
            </label>
            <input
              type="url"
              className="form-control custom-input"
              id="imageUrl"
              name="imageUrl"
              value={attraction.imageUrl || ""}
              onChange={handleInput}
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="rating" className="form-label">
                <i className="fas fa-star"></i> Rating (0-5)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                className="form-control custom-input"
                id="rating"
                name="rating"
                value={attraction.rating || ""}
                onChange={handleInput}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="entranceFee" className="form-label">
                <i className="fas fa-ticket-alt"></i> Entrance Fee (THB)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="form-control custom-input"
                id="entranceFee"
                name="entranceFee"
                value={attraction.entranceFee || ""}
                onChange={handleInput}
              />
            </div>
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-custom btn-lg">
              <i className="fas fa-save"></i> Update Attraction
            </button>
            <button 
              type="button" 
              className="btn btn-secondary btn-lg"
              onClick={() => navigate('/list-attraction')}
            >
              <i className="fas fa-times"></i> Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAttraction;