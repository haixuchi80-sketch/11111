import { IndustryProfile, IndustryCognitionEngine as IndustryCognitionEngineInterface } from '../../types/runtime';

export class IndustryCognitionEngine implements IndustryCognitionEngineInterface {
  private industryKeywords: Record<string, { type: IndustryProfile['type'], subtype: string }> = {
    '批发': { type: 'wholesale', subtype: 'general' },
    'wholesale': { type: 'wholesale', subtype: 'general' },
    '服装批发': { type: 'wholesale', subtype: 'apparel' },
    '直播': { type: 'd2c', subtype: 'live_stream' },
    'live stream': { type: 'd2c', subtype: 'live_stream' },
    '带货': { type: 'd2c', subtype: 'live_stream' },
    '餐厅': { type: 'restaurant', subtype: 'general' },
    'restaurant': { type: 'restaurant', subtype: 'general' },
    '订阅': { type: 'subscription', subtype: 'general' },
    'subscription': { type: 'subscription', subtype: 'general' },
    '服务': { type: 'service', subtype: 'general' },
    'service': { type: 'service', subtype: 'general' },
    '零售': { type: 'retail', subtype: 'general' },
    'retail': { type: 'retail', subtype: 'general' }
  };

  public analyzeIndustry(prompt: string): IndustryProfile {
    const lowerPrompt = prompt.toLowerCase();
    let industryType: IndustryProfile['type'] = 'retail';
    let subtype = 'general';

    for (const [keyword, profile] of Object.entries(this.industryKeywords)) {
      if (lowerPrompt.includes(keyword)) {
        industryType = profile.type;
        subtype = profile.subtype;
        break;
      }
    }

    switch (industryType) {
      case 'wholesale':
        return this.getWholesaleProfile(subtype);
      case 'd2c':
        return this.getD2CProfile(subtype);
      case 'restaurant':
        return this.getRestaurantProfile(subtype);
      case 'service':
        return this.getServiceProfile(subtype);
      case 'subscription':
        return this.getSubscriptionProfile(subtype);
      default:
        return this.getRetailProfile(subtype);
    }
  }

  public getRetailProfile(subtype: string): IndustryProfile {
    return {
      type: 'retail',
      subtype,
      businessGoals: [
        'Maximize conversion rate',
        'Build brand loyalty',
        'Showcase products',
        'Create seamless shopping experience'
      ],
      targetCustomers: ['End consumers', 'Shoppers', 'Browsers'],
      keyTrustSignals: ['Reviews', 'Return policy', 'Secure checkout', 'Social proof'],
      conversionPriorities: ['Add to cart', 'Checkout', 'Repeat purchase'],
      layoutRequirements: ['Hero', 'Products', 'Trust', 'CTA']
    };
  }

  public getWholesaleProfile(subtype: string): IndustryProfile {
    return {
      type: 'wholesale',
      subtype,
      businessGoals: [
        'Quickly establish brand trust',
        'Highlight supply capabilities',
        'Enhance wholesale perception',
        'Generate B2B inquiries'
      ],
      targetCustomers: ['Store owners', 'Live stream teams', 'Buyers', 'Resellers'],
      keyTrustSignals: ['Factory photos', 'MOQ information', 'Certifications', 'Bulk pricing'],
      conversionPriorities: ['Inquiry form', 'Contact info', 'Sample request', 'Bulk order'],
      layoutRequirements: ['Brand credibility', 'Bestsellers', 'Supply chain', 'Inquiry CTA']
    };
  }

  public getD2CProfile(subtype: string): IndustryProfile {
    return {
      type: 'd2c',
      subtype,
      businessGoals: [
        'Create excitement',
        'Enable impulse purchases',
        'Build community',
        'Leverage social proof'
      ],
      targetCustomers: ['Live viewers', 'Social followers', 'Fans', 'Impulse buyers'],
      keyTrustSignals: ['Live demos', 'Limited stock', 'Flash sales', 'Host credibility'],
      conversionPriorities: ['Buy now', 'Limited offer', 'Flash sale', 'Community join'],
      layoutRequirements: ['Live CTA', 'Product highlights', 'Urgency triggers', 'Social proof wall']
    };
  }

  public getRestaurantProfile(subtype: string): IndustryProfile {
    return {
      type: 'restaurant',
      subtype,
      businessGoals: [
        'Showcase ambiance',
        'Highlight menu',
        'Enable reservations',
        'Build food craving'
      ],
      targetCustomers: ['Diners', 'Food lovers', 'Locals', 'Tourists'],
      keyTrustSignals: ['Food photos', 'Reviews', 'Location', 'Hours'],
      conversionPriorities: ['Reserve table', 'View menu', 'Order online', 'Directions'],
      layoutRequirements: ['Ambiance hero', 'Menu showcase', 'Reservation CTA', 'Reviews']
    };
  }

  public getServiceProfile(subtype: string): IndustryProfile {
    return {
      type: 'service',
      subtype,
      businessGoals: [
        'Demonstrate expertise',
        'Build credibility',
        'Explain value',
        'Generate leads'
      ],
      targetCustomers: ['Clients', 'Businesses', 'Decision makers'],
      keyTrustSignals: ['Portfolio', 'Case studies', 'Testimonials', 'Credentials'],
      conversionPriorities: ['Contact form', 'Consultation request', 'Quote request', 'Call to action'],
      layoutRequirements: ['Expertise showcase', 'Portfolio', 'Trust signals', 'Lead CTA']
    };
  }

  public getSubscriptionProfile(subtype: string): IndustryProfile {
    return {
      type: 'subscription',
      subtype,
      businessGoals: [
        'Show recurring value',
        'Build long-term relationship',
        'Highlight benefits',
        'Reduce churn'
      ],
      targetCustomers: ['Subscribers', 'Members', 'Long-term customers'],
      keyTrustSignals: ['Pause anytime', 'Cancel easily', 'Member benefits', 'Past value'],
      conversionPriorities: ['Subscribe now', 'Choose plan', 'Free trial', 'Join community'],
      layoutRequirements: ['Value proposition', 'Plans comparison', 'Testimonials', 'Subscription CTA']
    };
  }

  public detectBusinessType(prompt: string): IndustryProfile['type'] {
    return this.analyzeIndustry(prompt).type;
  }
}
