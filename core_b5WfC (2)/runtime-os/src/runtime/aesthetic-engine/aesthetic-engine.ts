import { BrandDNA, AestheticRules, AestheticEngine as AestheticEngineInterface } from '../../types/runtime';

export class AestheticEngine implements AestheticEngineInterface {
  public generateRules(dna: BrandDNA): AestheticRules {
    return {
      spacingScale: this.getSpacingPreset(dna),
      typographyScale: this.getTypographyPreset(dna),
      colorPalette: this.getColorMood(dna),
      layoutGrid: this.getLayoutGrid(dna),
      visualRhythm: this.getVisualRhythm(dna),
      whitespaceRatio: this.getWhitespaceRatio(dna)
    };
  }

  public getSpacingPreset(dna: BrandDNA): number[] {
    if (dna.visualRules.spacing === 'extravagant') {
      return [8, 16, 24, 32, 48, 64, 80];
    }
    if (dna.visualRules.spacing === 'generous') {
      return [6, 12, 18, 24, 36, 48, 60];
    }
    if (dna.visualRules.spacing === 'balanced') {
      return [4, 8, 12, 16, 24, 32, 40];
    }
    return [2, 4, 8, 12, 16, 20, 24];
  }

  public getTypographyPreset(dna: BrandDNA): number[] {
    if (dna.visualRules.typographyRhythm === 'aggressive') {
      return [12, 14, 16, 20, 28, 36, 48, 64];
    }
    if (dna.visualRules.typographyRhythm === 'dynamic') {
      return [12, 14, 16, 18, 24, 32, 40, 48];
    }
    return [12, 13, 14, 16, 18, 24, 28, 32];
  }

  public getColorMood(dna: BrandDNA): string[] {
    return [
      dna.colorEmotion.primary,
      ...dna.colorEmotion.secondary,
      dna.colorEmotion.accent
    ];
  }

  public getVisualGravity(dna: BrandDNA): BrandDNA['visualGravity'] {
    return dna.visualGravity;
  }

  private getLayoutGrid(dna: BrandDNA): number {
    if (dna.personality.minimalism > 0.8) {
      return 4;
    }
    if (dna.personality.sophistication > 0.7) {
      return 12;
    }
    return 8;
  }

  private getVisualRhythm(dna: BrandDNA): string {
    if (dna.visualRules.typographyRhythm === 'aggressive') {
      return 'strong-beat';
    }
    if (dna.visualRules.typographyRhythm === 'dynamic') {
      return 'syncopated';
    }
    return 'steady-flow';
  }

  private getWhitespaceRatio(dna: BrandDNA): number {
    if (dna.visualRules.visualBreathing === 'maximal') {
      return 0.6;
    }
    if (dna.visualRules.visualBreathing === 'moderate') {
      return 0.4;
    }
    return 0.25;
  }

  public getPremiumSpacingMultiplier(dna: BrandDNA): number {
    return dna.premiumSpacing;
  }

  public getHierarchyStyle(dna: BrandDNA): string {
    if (dna.visualRules.hierarchy === 'dramatic') {
      return 'extreme-contrast';
    }
    if (dna.visualRules.hierarchy === 'clear') {
      return 'clear-hierarchy';
    }
    return 'subtle-hierarchy';
  }

  public getFocusStrategy(dna: BrandDNA): string {
    if (dna.visualRules.focus === 'directional') {
      return 'directional-flow';
    }
    if (dna.visualRules.focus === 'centered') {
      return 'central-focus';
    }
    return 'distributed-balance';
  }
}
