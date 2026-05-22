import { SimpleIntent, IdentityVector, RealityBlueprintCore } from '../../types/runtime';

export class RealityBlueprintSimple {
  public generate(intent: SimpleIntent, identity: IdentityVector): RealityBlueprintCore {
    const { style, commerceType } = intent;
    
    return {
      heroStrategy: this.getHeroStrategy(style, commerceType),
      trustStructure: this.getTrustStructure(identity),
      productFlow: this.getProductFlow(commerceType),
      conversionFlow: this.getConversionFlow(style),
      emotionalStructure: this.getEmotionalStructure(style),
      visualGravity: this.getVisualGravity(style),
      interactionPattern: this.getInteractionPattern(style)
    };
  }

  private getHeroStrategy(style: string, commerceType: string): string {
    if (style.includes('luxury') || style.includes('dark')) {
      return 'bold-hero-statement';
    }
    if (style.includes('minimal')) {
      return 'quiet-confidence';
    }
    return 'story-driven-hero';
  }

  private getTrustStructure(identity: IdentityVector): string {
    if (identity.authority > 0.8) {
      return 'credentials-first';
    }
    if (identity.luxury > 0.8) {
      return 'exclusivity-signals';
    }
    return 'social-proof-cascade';
  }

  private getProductFlow(commerceType: string): string {
    const flows: Record<string, string> = {
      coffee: 'curated-menu-path',
      bakery: 'fresh-daily-showcase',
      fashion: 'collection-browse',
      tech: 'feature-comparison',
      restaurant: 'menu-story-flow',
      pet: 'category-companion'
    };
    return flows[commerceType] || 'category-based-browse';
  }

  private getConversionFlow(style: string): string {
    if (style.includes('luxury')) {
      return 'deliberate-premium';
    }
    if (style.includes('dark')) {
      return 'urgent-exclusive';
    }
    return 'friendly-encouraging';
  }

  private getEmotionalStructure(style: string): string {
    if (style.includes('luxury') || style.includes('dark')) {
      return 'aspiration-elite';
    }
    if (style.includes('minimal')) {
      return 'calm-clarity';
    }
    return 'warm-connection';
  }

  private getVisualGravity(style: string): string {
    if (style.includes('luxury')) {
      return 'center-symmetric';
    }
    if (style.includes('dark')) {
      return 'dynamic-asymmetric';
    }
    if (style.includes('minimal')) {
      return 'clean-negative-space';
    }
    return 'balanced-flow';
  }

  private getInteractionPattern(style: string): string {
    if (style.includes('luxury')) {
      return 'intentional-deliberate';
    }
    if (style.includes('dark')) {
      return 'precise-bold';
    }
    if (style.includes('minimal')) {
      return 'subtle-elegant';
    }
    return 'friendly-responsive';
  }
}
