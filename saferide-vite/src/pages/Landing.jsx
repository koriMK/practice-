import { ArrowRight, Shield, Clock, Smartphone } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Landing = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      <section className="hero-gradient" style={{ color: 'white', padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            Safe Transportation<br />
            <span style={{ color: 'var(--primary)' }}>You Can Trust</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--gray-300)', marginBottom: '2rem', maxWidth: '32rem', margin: '0 auto 2rem' }}>
            Professional designated drivers and reliable ride services. Get home safely, every time.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/request-trip" style={{ textDecoration: 'none' }}>
              <Button size="lg">
                Request a Driver <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
              </Button>
            </a>
            <a href="/driver" style={{ textDecoration: 'none' }}>
              <Button variant="secondary" size="lg">Become a Driver</Button>
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 0', background: 'var(--gray-50)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '1rem' }}>Why Choose SafeRide?</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--gray-600)' }}>Safety, reliability, and convenience in every ride</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Shield size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Verified Drivers</h3>
              <p style={{ color: 'var(--gray-600)' }}>All drivers undergo thorough background checks and verification</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Clock size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>24/7 Available</h3>
              <p style={{ color: 'var(--gray-600)' }}>Round-the-clock service whenever you need a safe ride home</p>
            </div>
            
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Smartphone size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Easy Booking</h3>
              <p style={{ color: 'var(--gray-600)' }}>Simple app interface with real-time tracking and updates</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--primary)', color: 'white', padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Ready for a Safe Ride?</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.9 }}>Join thousands of satisfied customers who trust SafeRide</p>
          <a href="/signup" style={{ textDecoration: 'none' }}>
            <Button variant="secondary" size="lg">Get Started Today <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} /></Button>
          </a>
        </div>
      </section>
    </div>
  );
};