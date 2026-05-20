import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-md-7 col-lg-6">
            <div className="card shadow-lg border-0 rounded-4 p-4">
              <h2 className="text-center fw-bold mb-2">Sign Up</h2>
              <p className="text-center text-muted mb-4">
                Create your FestoHub account
              </p>

              <form>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter first name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create password"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm password"
                  />
                </div>

                <button type="submit" className="btn btn-warning w-100 py-2 fw-semibold">
                  Create Account
                </button>
              </form>

              <p className="text-center mt-3 mb-0">
                Already have an account?{' '}
                <Link to="/login" className="text-decoration-none fw-semibold">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;