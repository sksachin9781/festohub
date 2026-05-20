import React from 'react';

function Hero() {
  return (
    <>
      <div className="container-fluid bg-dark text-light py-5">
        <div className="container">
          <div className="row align-items-center min-vh-75">

            {/* Left Content */}
            <div className="col-md-6">
              <h1 className="display-3 fw-bold">
                Welcome to FestoHub
              </h1>

              <p className="lead mt-4">
                Discover exciting college festivals, cultural events,
                tech fests, and competitions all in one place.
              </p>

              <button className="btn btn-warning btn-lg mt-3">
                Explore Events
              </button>
            </div>

            {/* Right Image */}
            <div className="col-md-6 text-center mt-5 mt-md-0">
              <img
                src="https://images.unsplash.com/photo-1511578314322-379afb476865"
                alt="Festival"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;