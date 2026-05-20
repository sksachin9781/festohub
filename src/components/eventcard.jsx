import React from 'react';

function EventCard(props) {
  return (
    <>
      <div className="col-md-4 mb-4">
        <div className="card h-100 shadow">

          {/* Event Image */}
          <img
            src={props.image}
            className="card-img-top"
            alt="event"
            height="250px"
          />

          {/* Card Body */}
          <div className="card-body">
            <h5 className="card-title fw-bold">
              {props.title}
            </h5>

            <p className="card-text text-muted">
              {props.description}
            </p>

            <p className="fw-semibold">
              📍 {props.location}
            </p>

            <p className="text-danger">
              📅 {props.date}
            </p>

            <button className="btn btn-dark w-100">
              Register Now
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default EventCard;