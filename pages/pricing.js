import React from 'react'
import Layout from '../components/Layout'

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for exploring HUSIN basics',
      features: [
        'Access to 3 core modules',
        '5GB cloud storage',
        'Community support',
        'Basic AI features'
      ]
    },
    {
      name: 'Professional',
      price: '$29',
      period: 'per month',
      description: 'For active creators and entrepreneurs',
      featured: true,
      features: [
        'Unlimited module access',
        '500GB cloud storage',
        'Priority support',
        'Advanced AI capabilities',
        'Custom integrations',
        'Analytics dashboard'
      ]
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'Custom SLA',
        'White-label options',
        'API access',
        'SSO integration'
      ]
    }
  ]

  return (
    <Layout title="Pricing" description="View our transparent pricing plans">
      <div className="pricing-container">
        <section className="pricing-hero">
          <div className="pricing-wrapper">
            <h1>Simple, Transparent Pricing</h1>
            <p className="pricing-subtitle">
              Choose the plan that works best for you. All plans come with a free 14-day trial.
            </p>
          </div>
        </section>

        <section className="pricing-grid-section">
          <div className="pricing-wrapper">
            <div className="pricing-grid">
              {plans.map((plan, index) => (
                <div key={index} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
                  <h3>{plan.name}</h3>
                  <div className="price">
                    {plan.price}
                    {plan.period && <span className="period">{plan.period}</span>}
                  </div>
                  <p className="description">{plan.description}</p>
                  <button className={`pricing-btn ${plan.featured ? 'primary' : 'outline'}`}>
                    Get Started
                  </button>
                  <ul className="features-list">
                    {plan.features.map((feature, i) => (
                      <li key={i}>
                        <span className="checkmark">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <style jsx>{`
          .pricing-container {
            width: 100%;
            background-color: var(--color-on-primary);
          }

          .pricing-hero {
            width: 100%;
            padding: 100px 20px;
            background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-secondary) 100%);
            text-align: center;
          }

          .pricing-wrapper {
            max-width: 1200px;
            margin: 0 auto;
          }

          .pricing-hero h1 {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-on-surface);
            margin: 0 0 16px 0;
            font-family: var(--font-family-heading);
          }

          .pricing-subtitle {
            font-size: 24px;
            color: var(--color-on-surface-secondary);
            margin: 0;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }

          .pricing-grid-section {
            width: 100%;
            padding: 80px 20px;
          }

          .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            align-items: start;
          }

          .pricing-card {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            padding: 40px 30px;
            border-radius: var(--border-radius-lg);
            transition: all 0.3s ease;
            display: flex;
            flex-direction: column;
            gap: 20px;
            position: relative;
          }

          .pricing-card.featured {
            border: 2px solid var(--color-primary);
            box-shadow: var(--shadow-level-2);
            transform: scale(1.05);
          }

          .pricing-card:hover {
            border-color: var(--color-primary);
            box-shadow: var(--shadow-level-2);
          }

          .pricing-card h3 {
            font-size: 24px;
            font-weight: 600;
            color: var(--color-on-surface);
            margin: 0;
          }

          .price {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-primary);
            margin: 0;
          }

          .period {
            font-size: 16px;
            color: var(--color-on-surface-secondary);
            font-weight: 400;
            margin-left: 8px;
          }

          .description {
            font-size: 15px;
            color: var(--color-on-surface-secondary);
            margin: 0;
          }

          .pricing-btn {
            padding: 12px 32px;
            border-radius: var(--border-radius-lg);
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            border: none;
          }

          .pricing-btn.primary {
            background-color: var(--color-primary);
            color: var(--color-on-primary);
          }

          .pricing-btn.primary:hover {
            background-color: var(--color-outline);
          }

          .pricing-btn.outline {
            background-color: transparent;
            color: var(--color-primary);
            border: 2px solid var(--color-primary);
          }

          .pricing-btn.outline:hover {
            background-color: var(--color-primary);
            color: var(--color-on-primary);
          }

          .features-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .features-list li {
            font-size: 14px;
            color: var(--color-on-surface-secondary);
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .checkmark {
            color: var(--color-primary);
            font-weight: 600;
          }

          @media (max-width: 768px) {
            .pricing-hero {
              padding: 60px 20px;
            }

            .pricing-hero h1 {
              font-size: 32px;
            }

            .pricing-subtitle {
              font-size: 18px;
            }

            .pricing-grid-section {
              padding: 40px 20px;
            }

            .pricing-card.featured {
              transform: scale(1);
            }
          }
        `}</style>
      </div>
    </Layout>
  )
}

export default Pricing
