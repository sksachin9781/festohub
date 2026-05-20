import Navbar from '../components/navbar';
import Hero from '../components/hero';
import EventCard from '../components/eventcard';
import Footer from '../components/footer';

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Upcoming Events</h2>
          <p className="text-muted">
            Explore the latest college fests, cultural nights, tech events, and competitions.
          </p>
        </div>

        <div className="row">
          <EventCard
            image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
            title="Tech Fest 2026"
            description="Hackathons, coding contests, workshops, and innovation challenges."
            location="Delhi University"
            date="25 May 2026"
          />

          <EventCard
            image="https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
            title="Music Night"
            description="Live bands, DJ night, and an amazing crowd experience."
            location="Mumbai"
            date="2 June 2026"
          />

          <EventCard
            image="https://images.unsplash.com/photo-1514525253161-7a46d19cd819"
            title="Cultural Night"
            description="Dance, drama, fashion show, and traditional performances."
            location="Lucknow"
            date="10 June 2026"
          />
        </div>
      </div>

      <div className="bg-white py-5">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded-4 h-100">
                <h4 className="fw-bold">Fast Discovery</h4>
                <p className="text-muted mb-0">
                  Find events quickly with a clean and simple interface.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded-4 h-100">
                <h4 className="fw-bold">Student Friendly</h4>
                <p className="text-muted mb-0">
                  Designed for students to explore and join festivals easily.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded-4 h-100">
                <h4 className="fw-bold">Responsive Design</h4>
                <p className="text-muted mb-0">
                  Looks good on mobile, tablet, and desktop screens.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;