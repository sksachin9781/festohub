import React from 'react';

function Footer() {
  return (
    <>
      <footer className="bg-dark text-light pt-5 pb-3 mt-5">
        <div className="container">
          <div className="row">

            {/* About */}
            <div className="col-md-4 mb-4">
              <h3 className="fw-bold text-warning">
                FestoHub
              </h3>

              <p>
                FestoHub helps students discover exciting college
                festivals, tech fests, cultural events, and competitions
                all in one platform.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">
                Quick Links
              </h5>

              <ul className="list-unstyled">
                <li>
                  <a href="#" className="text-light text-decoration-none">
                    Home
                  </a>
                </li>

                <li>
                  <a href="#" className="text-light text-decoration-none">
                    Events
                  </a>
                </li>

                <li>
                  <a href="#" className="text-light text-decoration-none">
                    Festivals
                  </a>
                </li>

                <li>
                  <a href="#" className="text-light text-decoration-none">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">
                Contact
              </h5>

              <p>📧 festohub@gmail.com</p>
              <p>📍 India</p>
              <p>📞 +91 9876543210</p>
            </div>

          </div>

          <hr />

          <div className="text-center">
            <p className="mb-0">
              © 2026 FestoHub | All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;