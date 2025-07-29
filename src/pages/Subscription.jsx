import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Crown, Check, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Subscription = () => {
  const { user, updateSubscription } = useAuth();
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = useState(false);
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      await createSession();
      updateSubscription('premium');
      alert('Welcome to Premium! You now have access to all exclusive recipes.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const freeFeatures = [
    'Access to basic recipe collection',
    'Standard recipe illustrations',
    'Basic search and filtering',
    'Create your favorites list'
  ];

  const premiumFeatures = [
    'Access to ALL rare historical recipes',
    'High-resolution vintage illustrations',
    'Historical context and cooking tips',
    'Early access to new collections',
    'Advanced search capabilities',
    'No advertisements',
    'Download recipes for offline use',
    'Priority customer support'
  ];

  return (
    <div className="container">
      <div style={{ padding: '2rem 0' }}>
        <h1 className="vintage-title" style={{ textAlign: 'center' }}>Subscription Plans</h1>
        <p className="vintage-subtitle" style={{ textAlign: 'center' }}>
          Choose the plan that best fits your culinary journey
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '2rem',
          maxWidth: '900px',
          margin: '2rem auto'
        }}>
          {/* Free Plan */}
          <div className="vintage-card" style={{ 
            position: 'relative',
            opacity: user.subscription_status === 'premium' ? 0.7 : 1
          }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Free Plan</h2>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#8b6914' }}>$0</div>
              <p style={{ color: '#666' }}>Perfect for casual recipe explorers</p>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
              {freeFeatures.map((feature, index) => (
                <li key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.8rem 0',
                  borderBottom: '1px solid rgba(212, 196, 160, 0.3)'
                }}>
                  <Check size={20} color="#8b6914" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {user.subscription_status === 'free' ? (
              <div style={{ 
                background: '#8b6914', 
                color: 'white', 
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: '600'
              }}>
                Current Plan
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#666' }}>
                You've upgraded to Premium!
              </div>
            )}
          </div>

          {/* Premium Plan */}
          <div className="vintage-card" style={{ 
            position: 'relative',
            border: '3px solid #daa520',
            background: 'linear-gradient(135deg, #faf8f1 0%, #f8f4e6 100%)'
          }}>
            <div style={{
              position: 'absolute',
              top: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg, #daa520 0%, #ffd700 100%)',
              color: 'white',
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Crown size={16} />
              MOST POPULAR
            </div>

            <div style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '1rem' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Crown size={24} color="#daa520" fill="#daa520" />
                Premium Plan
              </h2>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#8b6914' }}>
                $9.99
                <span style={{ fontSize: '1rem', color: '#666' }}>/month</span>
              </div>
              <p style={{ color: '#666' }}>For serious culinary historians</p>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
              {premiumFeatures.map((feature, index) => (
                <li key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.8rem 0',
                  borderBottom: '1px solid rgba(212, 196, 160, 0.3)'
                }}>
                  <Check size={20} color="#daa520" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {user.subscription_status === 'premium' ? (
              <div style={{ 
                background: 'linear-gradient(135deg, #8b6914 0%, #daa520 100%)', 
                color: 'white', 
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <Crown size={20} />
                Current Plan
              </div>
            ) : (
              <button
                onClick={handleUpgrade}
                disabled={loading}
                className="vintage-button"
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                {loading ? (
                  'Processing Payment...'
                ) : (
                  <>
                    <Crown size={20} />
                    Upgrade to Premium
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Feature Comparison */}
        <div className="vintage-card" style={{ maxWidth: '800px', margin: '3rem auto' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>What You Get With Premium</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <Lock size={48} color="#8b6914" style={{ marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '1rem' }}>Exclusive Recipes</h4>
              <p>Access to rare medieval, colonial, and other hard-to-find historical recipes not available in the free plan.</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                background: '#8b6914', 
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                HD
              </div>
              <h4 style={{ marginBottom: '1rem' }}>High-Quality Illustrations</h4>
              <p>Download and view high-resolution vintage-style illustrations perfect for printing and collecting.</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#8b6914',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: '1.2rem'
              }}>
                📚
              </div>
              <h4 style={{ marginBottom: '1rem' }}>Historical Context</h4>
              <p>Learn about the origins, cultural significance, and interesting stories behind each historical recipe.</p>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            * Cancel anytime. No long-term commitments. All payments are processed securely.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Subscription;