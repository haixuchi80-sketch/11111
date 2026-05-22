import { IntentAnalysis, BrandPersonality, IdentityVectorSystem as IdentityVectorSystemInterface } from '../../types/runtime';

export class IdentityVectorSystem implements IdentityVectorSystemInterface {
  private aestheticPresets: Record<string, any> = {
    'luxury': {
      spacing: 'generous',
      layout: 'symmetric',
      animation: 'subtle',
      shadows: 'soft',
      typographyScale: '1.333'
    },
    'minimal': {
      spacing: 'balanced',
      layout: 'asymmetric',
      animation: 'minimal',
      shadows: 'none',
      typographyScale: '1.2'
    },
    'dark': {
      spacing: 'compact',
      layout: 'grid',
      animation: 'dynamic',
      shadows: 'bold',
      typographyScale: '1.25'
    },
    'vintage': {
      spacing: 'warm',
      layout: 'organic',
      animation: 'gentle',
      shadows: 'natural',
      typographyScale: '1.15'
    },
    'modern': {
      spacing: 'balanced',
      layout: 'flexible',
      animation: 'smooth',
      shadows: 'light',
      typographyScale: '1.25'
    },
    'tech': {
      spacing: 'precise',
      layout: 'modular',
      animation: 'high-tech',
      shadows: 'glow',
      typographyScale: '1.3'
    }
  };

  private colorPalettes: Record<string, string[]> = {
    'luxury': ['#0F0F0F', '#D4AF37', '#1A1A1A', '#C9B037', '#2A2A2A'],
    'minimal': ['#FFFFFF', '#000000', '#F5F5F5', '#333333', '#E5E5E5'],
    'dark': ['#0A0A0A', '#1A1A2E', '#16213E', '#0F3460', '#E94560'],
    'vintage': ['#FDF8F3', '#8B4513', '#D2B48C', '#654321', '#DEB887'],
    'modern': ['#6366F1', '#8B5CF6', '#EC4899', '#F43F5E', '#06B6D4'],
    'organic': ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0', '#D1FAE5'],
    'tech': ['#000000', '#00FF88', '#0088FF', '#8800FF', '#FF0088']
  };

  private typographyPresets: Record<string, string> = {
    'luxury': 'Playfair Display, Georgia, serif',
    'minimal': 'Inter, Helvetica, Arial, sans-serif',
    'dark': 'Space Grotesk, Roboto, sans-serif',
    'vintage': 'Lora, Georgia, serif',
    'modern': 'Inter, system-ui, sans-serif',
    'tech': 'Roboto Mono, Fira Code, monospace'
  };

  private brandArchetypes: Record<string, string[]> = {
    'coffee': ['The Artist', 'The Lover', 'The Sage'],
    'bakery': ['The Innocent', 'The Caregiver', 'The Creator'],
    'fashion': ['The Hero', 'The Magician', 'The Lover'],
    'tech': ['The Explorer', 'The Magician', 'The Hero'],
    'restaurant': ['The Caregiver', 'The Lover', 'The Everyman'],
    'fitness': ['The Hero', 'The Warrior', 'The Athlete'],
    'beauty': ['The Lover', 'The Creator', 'The Innocent'],
    'bookstore': ['The Sage', 'The Explorer', 'The Creator']
  };

  public async generate(intent: IntentAnalysis): Promise<BrandPersonality> {
    const name = this.generateBrandName(intent);
    const archetype = this.selectArchetype(intent);
    const aesthetic = intent.brandStyle;
    
    return {
      id: `identity_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      name,
      archetype,
      tone: this.determineTone(aesthetic),
      aesthetic,
      colorPalette: this.getColorPalette(aesthetic),
      typography: this.getTypography(aesthetic),
      values: this.generateValues(intent, archetype),
      voice: this.generateVoice(aesthetic, archetype)
    };
  }

  public getAestheticPreset(style: string): any {
    return this.aestheticPresets[style] || this.aestheticPresets['modern'];
  }

  public getColorPalette(aesthetic: string): string[] {
    return this.colorPalettes[aesthetic] || this.colorPalettes['modern'];
  }

  public getTypography(aesthetic: string): string {
    return this.typographyPresets[aesthetic] || this.typographyPresets['modern'];
  }

  private generateBrandName(intent: IntentAnalysis): string {
    const industryNames: Record<string, string[]> = {
      'coffee': ['Noir', 'Velvet', 'Aurora', 'Ember', 'Crimson', 'Obsidian'],
      'bakery': ['Hearth', 'Golden', 'Warm', 'Sweet', 'Fresh', 'Homemade'],
      'fashion': ['Verve', 'Edge', 'Chic', 'Luxe', 'Elegance', 'Style'],
      'tech': ['Nexus', 'Quantum', 'Vertex', 'Pulse', 'Signal', 'Core'],
      'restaurant': ['Harbor', 'Gather', 'Feast', 'Table', 'Kitchen', 'Oven'],
      'fitness': ['Forge', 'Peak', 'Edge', 'Drive', 'Pulse', 'Iron'],
      'beauty': ['Glow', 'Radiance', 'Pure', 'Lume', 'Aura', 'Essence'],
      'bookstore': ['Page', 'Chapter', 'Shelf', 'Library', 'Story', 'Nook']
    };

    const names = industryNames[intent.industry] || ['Nova', 'Prime', 'Core', 'Vertex'];
    const prefix = names[Math.floor(Math.random() * names.length)];
    
    const suffixes = {
      'luxury': ['Atelier', 'Boutique', 'Gallery', 'Collection', 'House'],
      'dark': ['Lab', 'Works', 'Division', 'Forge', 'Studio'],
      'minimal': ['Studio', 'Space', 'Lab', 'Co', 'Works'],
      'tech': ['Systems', 'Labs', 'Technologies', 'Dynamics', 'Works']
    };

    const styleSuffixes = suffixes[intent.brandStyle as keyof typeof suffixes] || ['Studio', 'Co', 'Works'];
    const suffix = styleSuffixes[Math.floor(Math.random() * styleSuffixes.length)];

    return `${prefix} ${suffix}`;
  }

  private selectArchetype(intent: IntentAnalysis): string {
    const archetypes = this.brandArchetypes[intent.industry] || ['The Creator', 'The Explorer', 'The Hero'];
    return archetypes[Math.floor(Math.random() * archetypes.length)];
  }

  private determineTone(aesthetic: string): string {
    const tones: Record<string, string> = {
      'luxury': 'Sophisticated & Exclusive',
      'minimal': 'Clean & Direct',
      'dark': 'Mysterious & Powerful',
      'vintage': 'Warm & Nostalgic',
      'modern': 'Fresh & Energetic',
      'tech': 'Precise & Innovative',
      'organic': 'Natural & Authentic'
    };
    return tones[aesthetic] || 'Balanced & Approachable';
  }

  private generateValues(intent: IntentAnalysis, archetype: string): string[] {
    const baseValues = ['Quality', 'Innovation', 'Customer Experience'];
    
    const archetypeValues: Record<string, string[]> = {
      'The Artist': ['Creativity', 'Uniqueness', 'Expression'],
      'The Hero': ['Excellence', 'Courage', 'Leadership'],
      'The Lover': ['Passion', 'Connection', 'Beauty'],
      'The Sage': ['Wisdom', 'Truth', 'Knowledge'],
      'The Explorer': ['Adventure', 'Discovery', 'Freedom'],
      'The Innocent': ['Purity', 'Simplicity', 'Joy'],
      'The Caregiver': ['Compassion', 'Generosity', 'Nurturing'],
      'The Creator': ['Imagination', 'Originality', 'Vision'],
      'The Magician': ['Transformation', 'Vision', 'Power']
    };

    return [...baseValues, ...(archetypeValues[archetype] || ['Authenticity', 'Growth'])];
  }

  private generateVoice(aesthetic: string, archetype: string): string {
    const voiceProfiles: Record<string, string> = {
      'luxury': 'Refined, confident, and discerning. Speaks with quiet authority.',
      'dark': 'Intense, direct, and compelling. Creates intrigue and tension.',
      'minimal': 'Clear, concise, and essential. No unnecessary words.',
      'tech': 'Precise, forward-looking, and technically sophisticated.',
      'vintage': 'Warm, storytelling, and reminiscent of a bygone era.',
      'organic': 'Genuine, earthy, and connected to nature.'
    };

    return voiceProfiles[aesthetic] || 'Balanced, friendly, and professional.';
  }
}
