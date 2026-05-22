import { BrandDNA, LayoutPlan, LayoutIntelligence as LayoutIntelligenceInterface } from '../../types/runtime';

export class LayoutIntelligence implements LayoutIntelligenceInterface {
  public generateLayout(dna: BrandDNA): LayoutPlan {
    return {
      heroStructure: this.determineHeroStructure(dna),
      productOrder: this.determineProductOrder(dna),
      trustStructure: this.determineTrustStructure(dna),
      contentRhythm: this.determineContentRhythm(dna),
      ctaPosition: this.determineCTAPosition(dna),
      sections: this.generateSections(dna)
    };
  }

  public determineHeroStructure(dna: BrandDNA): string {
    if (dna.personality.authority > 0.8 || dna.personality.coldness > 0.7) {
      return 'hero-oppressive';
    }
    if (dna.personality.minimalism > 0.8) {
      return 'hero-minimal-focus';
    }
    if (dna.personality.warmth > 0.7) {
      return 'hero-welcoming';
    }
    return 'hero-classic';
  }

  public determineProductOrder(dna: BrandDNA): string[] {
    if (dna.personality.sophistication > 0.8) {
      return ['hero-product', 'collection', 'featured', 'accessories'];
    }
    if (dna.personality.warmth > 0.7) {
      return ['story', 'products', 'collections', 'specials'];
    }
    if (dna.personality.futuristic > 0.7) {
      return ['new', 'featured', 'all', 'archive'];
    }
    return ['featured', 'collections', 'products', 'specials'];
  }

  public determineTrustStructure(dna: BrandDNA): string {
    if (dna.personality.authority > 0.8) {
      return 'credentials-first';
    }
    if (dna.personality.minimalism > 0.8) {
      return 'quiet-confidence';
    }
    if (dna.personality.warmth > 0.7) {
      return 'social-proof-cascade';
    }
    return 'trust-by-association';
  }

  public determineCTAPosition(dna: BrandDNA): string {
    if (dna.personality.sophistication > 0.8 || dna.personality.minimalism > 0.8) {
      return 'intentional-placement';
    }
    if (dna.personality.authority > 0.8) {
      return 'strategic-location';
    }
    if (dna.personality.warmth > 0.7) {
      return 'multiple-touchpoints';
    }
    return 'standard-flow';
  }

  private determineContentRhythm(dna: BrandDNA): string {
    if (dna.visualRules.typographyRhythm === 'aggressive') {
      return 'high-contrast';
    }
    if (dna.visualRules.typographyRhythm === 'dynamic') {
      return 'dynamic-pacing';
    }
    return 'steady-pacing';
  }

  private generateSections(dna: BrandDNA): LayoutPlan['sections'] {
    const sections: LayoutPlan['sections'] = [];
    const emphasis = dna.visualGravity;

    sections.push({
      type: 'hero',
      order: 0,
      emphasis: emphasis.heroWeight
    });

    sections.push({
      type: 'products',
      order: 1,
      emphasis: emphasis.productWeight
    });

    sections.push({
      type: 'trust',
      order: 2,
      emphasis: emphasis.trustWeight
    });

    sections.push({
      type: 'cta',
      order: 3,
      emphasis: emphasis.ctaWeight
    });

    return sections.sort((a, b) => a.order - b.order);
  }

  public getSectionOrder(dna: BrandDNA): string[] {
    const plan = this.generateLayout(dna);
    return plan.sections.map(s => s.type);
  }

  public getLayoutStrategy(dna: BrandDNA): string {
    return dna.layoutStrategy;
  }
}
