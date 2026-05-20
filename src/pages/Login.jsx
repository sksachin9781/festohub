import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4 p-4">
              <h2 className="text-center fw-bold mb-2">Login</h2>
              <p className="text-center text-muted mb-4">
                Welcome back to FestoHub
              </p>

              <form>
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
                    placeholder="Enter your password"
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="remember" />
                    <label className="form-check-label" htmlFor="remember">
                      Remember me
                    </label>
                  </div>
                  <a href="#" className="text-decoration-none">
                    Forgot password?
                  </a>
                </div>

                <button type="submit" className="btn btn-warning w-100 py-2 fw-semibold">
                  Login
                </button>
              </form>

              <p className="text-center mt-3 mb-0">
                Don&apos;t have an account?{' '}
                <Link to="/signup" className="text-decoration-none fw-semibold">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;