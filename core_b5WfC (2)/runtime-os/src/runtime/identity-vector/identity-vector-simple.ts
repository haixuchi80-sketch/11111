import { SimpleIntent, IdentityVector } from '../../types/runtime';

export class IdentityVectorSystemSimple {
  public generate(simpleIntent: SimpleIntent): IdentityVector {
    const { style, emotion, brandTone } = simpleIntent;
    
    const vector: IdentityVector = {
      luxury: 0.5,
      cyber: 0.3,
      minimal: 0.5,
      masculine: 0.5,
      authority: 0.5,
      organic: 0.3,
      playful: 0.3,
      premium: 0.5
    };

    if (style.includes('luxury')) {
      vector.luxury = 0.92;
      vector.premium = 0.88;
      vector.authority = 0.81;
      vector.minimal = 0.71;
    }

    if (style.includes('dark') || style.includes('techwear')) {
      vector.cyber = 0.65;
      vector.masculine = 0.88;
      vector.authority = 0.85;
      vector.luxury = 0.75;
    }

    if (style.includes('minimal') || style.includes('silver')) {
      vector.minimal = 0.95;
      vector.organic = 0.2;
      vector.playful = 0.15;
    }

    if (style.includes('futuristic') || style.includes('tech')) {
      vector.cyber = 0.85;
      vector.minimal = 0.7;
      vector.authority = 0.75;
    }

    if (style.includes('organic') || style.includes('natural')) {
      vector.organic = 0.9;
      vector.playful = 0.6;
      vector.luxury = 0.4;
    }

    if (emotion.includes('premium')) {
      vector.premium = Math.max(vector.premium, 0.85);
    }

    if (brandTone.includes('authority')) {
      vector.authority = Math.max(vector.authority, 0.9);
    }

    return vector;
  }
}
