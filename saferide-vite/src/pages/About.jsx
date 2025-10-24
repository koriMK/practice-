import { Shield, Users, Award, Heart } from 'lucide-react';

export const About = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      <section style={{ background: 'var(--gray-900)', color: 'white', padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 'bold', marginBottom: '1.5rem' }}>About SafeRide</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--gray-300)', maxWidth: '32rem', margin: '0 auto' }}>
            Revolutionizing transportation safety in Kenya through trusted designated drivers and reliable ride services.
          </p>
        </div>
      </section>

      <section style={{ padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '1rem' }}>Our Mission</h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                To provide safe, reliable, and affordable transportation solutions that prioritize passenger safety and peace of mind. 
                We believe everyone deserves to get home safely, every time.
              </p>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.7 }}>
                Founded in 2024, SafeRide has quickly become Kenya's most trusted platform for designated driver services, 
                connecting responsible drivers with passengers who value safety above all else.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=400&fit=crop" alt="Safe driving" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: 'var(--radius-lg)' }} />
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 0', background: 'var(--gray-50)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '1rem' }}>Our Values</h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--gray-600)' }}>The principles that guide everything we do</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Shield size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Safety First</h3>
              <p style={{ color: 'var(--gray-600)' }}>Every decision we make prioritizes the safety and security of our passengers and drivers.</p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Users size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Community</h3>
              <p style={{ color: 'var(--gray-600)' }}>Building a trusted community of drivers and riders who look out for each other.</p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Award size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Excellence</h3>
              <p style={{ color: 'var(--gray-600)' }}>Continuously improving our service to exceed expectations and set new standards.</p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Heart size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>Care</h3>
              <p style={{ color: 'var(--gray-600)' }}>Treating every passenger and driver with respect, empathy, and genuine care.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>10,000+</div>
              <div style={{ color: 'var(--gray-600)', fontWeight: '500' }}>Safe Rides Completed</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>500+</div>
              <div style={{ color: 'var(--gray-600)', fontWeight: '500' }}>Verified Drivers</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>50+</div>
              <div style={{ color: 'var(--gray-600)', fontWeight: '500' }}>Cities Covered</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>4.9★</div>
              <div style={{ color: 'var(--gray-600)', fontWeight: '500' }}>Average Rating</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};