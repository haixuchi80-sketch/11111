import { BrandDNA, UserPsychologyModel, ConversionPsychologyEngine as ConversionPsychologyEngineInterface } from '../../types/runtime';

export class ConversionPsychologyEngine implements ConversionPsychologyEngineInterface {
  public generateModel(dna: BrandDNA): UserPsychologyModel {
    return {
      decisionStyle: this.determineDecisionStyle(dna),
      purchaseTrigger: this.determinePurchaseTrigger(dna),
      trustSignals: this.determineTrustSignals(dna),
      emotionalHooks: this.determineEmotionalHooks(dna)
    };
  }

  public determineDecisionStyle(dna: BrandDNA): string {
    if (dna.personality.sophistication > 0.8 || dna.personality.coldness > 0.7) {
      return 'emotional_first';
    }
    if (dna.personality.futuristic > 0.7 || dna.personality.minimalism > 0.7) {
      return 'logic_first';
    }
    if (dna.personality.warmth > 0.7) {
      return 'trust_first';
    }
    return 'balanced';
  }

  public determinePurchaseTrigger(dna: BrandDNA): string {
    if (dna.personality.authority > 0.8) {
      return 'exclusivity';
    }
    if (dna.personality.minimalism > 0.8) {
      return 'perfection';
    }
    if (dna.personality.warmth > 0.7) {
      return 'connection';
    }
    if (dna.personality.futuristic > 0.7) {
      return 'innovation';
    }
    return 'value';
  }

  public determineTrustSignals(dna: BrandDNA): string[] {
    const signals: string[] = [];

    if (dna.personality.authority > 0.8) {
      signals.push('credentials', 'expertise', 'premium-association');
    } else if (dna.personality.minimalism > 0.8) {
      signals.push('transparency', 'quality', 'simplicity');
    } else if (dna.personality.warmth > 0.7) {
      signals.push('testimonials', 'story',authenticity');
    } else {
      signals.push('social-proof', 'reviews', 'guarantees');
    }

    return signals;
  }

  public determineEmotionalHooks(dna: BrandDNA): string[] {
    const hooks: string[] = [];

    if (dna.personality.coldness > 0.7 || dna.personality.authority > 0.8) {
      hooks.push('status', 'exclusivity', 'power');
    } else if (dna.personality.minimalism > 0.8) {
      hooks.push('clarity', 'perfection', 'elegance');
    } else if (dna.personality.warmth > 0.7) {
      hooks.push('connection', 'warmth', 'community');
    } else if (dna.personality.futuristic > 0.7) {
      hooks.push('future', 'innovation', 'progress');
    } else {
      hooks.push('quality', 'value', 'trust');
    }

    return hooks;
  }

  public getConversionPath(dna: BrandDNA): string[] {
    return dna.conversionPath;
  }

  public getConversionPathWithPsychology(dna: BrandDNA): string[] {
    const model = this.generateModel(dna);
    const path = [...dna.conversionPath];

    if (model.decisionStyle === 'emotional_first') {
      path.unshift('emotional-connection');
    }

    return path;
  }
}
