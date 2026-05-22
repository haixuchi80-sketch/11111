import { BrandDNA, BrandDNAEngine as BrandDNAEngineInterface, BrandTrait, IndustryProfile } from '../../types/runtime';
import { IndustryCognitionEngine } from '../industry-cognition/industry-cognition';

export class BrandDNAEngine implements BrandDNAEngineInterface {
  private industryCognition: IndustryCognitionEngine = new IndustryCognitionEngine();
  private archetypeKeywords: Record<string, string[]> = {
    'the_cold_authority': ['高级', '暗黑', '机械', 'luxury', 'dark', 'industrial', '黑金'],
    'the_minimal_future': ['极简', '苹果', '未来', 'minimal', 'apple', 'futuristic', 'clean'],
    'the_warm_creator': ['自然', '有机', '艺术', 'natural', 'organic', 'artistic', 'warm'],
    'the_power_athlete': ['力量', '速度', '热血', 'power', 'speed', 'nike', 'athlete'],
    'the_luxury_artist': ['高级', '艺术', 'aesop', 'sophisticated', 'art'],
    'the_tokyo_brand': ['东京', '潮牌', 'tokyo', 'streetwear', 'fashion']
  };

  public async generateDNA(prompt: string): Promise<BrandDNA> {
    const lowerPrompt = prompt.toLowerCase();
    const industry = this.industryCognition.analyzeIndustry(prompt);
    const archetype = this.getArchetype(prompt, industry);
    const personality = this.getPersonalityTraits(prompt);
    const audience = this.getAudienceProfile(prompt, industry);

    return {
      id: `dna_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: this.generateBrandName(archetype, industry),
      archetype,
      traits: this.generateTraits(personality),
      personality,
      industry,
      audience,
      visualRules: this.generateVisualRules(personality, industry),
      colorEmotion: this.generateColorEmotion(personality, archetype),
      visualGravity: this.generateVisualGravity(personality, industry),
      conversionPath: this.generateConversionPath(personality, archetype, industry),
      layoutStrategy: this.determineLayoutStrategy(personality, industry),
      premiumSpacing: this.determinePremiumSpacing(personality)
    };
  }

  public getArchetype(prompt: string, industry?: IndustryProfile): string {
    const lowerPrompt = prompt.toLowerCase();
    for (const [archetype, keywords] of Object.entries(this.archetypeKeywords)) {
      for (const keyword of keywords) {
        if (lowerPrompt.includes(keyword)) {
          return archetype;
        }
      }
    }
    return 'the_modern_creator';
  }

  public getPersonalityTraits(prompt: string): BrandDNA['personality'] {
    const lowerPrompt = prompt.toLowerCase();
    const personality = {
      coldness: 0.3,
      authority: 0.5,
      industrial: 0.2,
      futuristic: 0.4,
      warmth: 0.5,
      playfulness: 0.4,
      sophistication: 0.5,
      minimalism: 0.5
    };

    if (lowerPrompt.includes('暗黑') || lowerPrompt.includes('dark')) {
      personality.coldness = 0.85;
      personality.authority = 0.9;
      personality.warmth = 0.2;
    }

    if (lowerPrompt.includes('高级') || lowerPrompt.includes('luxury')) {
      personality.sophistication = 0.92;
      personality.authority = 0.85;
    }

    if (lowerPrompt.includes('机械') || lowerPrompt.includes('industrial')) {
      personality.industrial = 0.88;
      personality.futuristic = 0.75;
    }

    if (lowerPrompt.includes('极简') || lowerPrompt.includes('minimal') || lowerPrompt.includes('苹果')) {
      personality.minimalism = 0.95;
      personality.sophistication = 0.88;
      personality.warmth = 0.35;
    }

    if (lowerPrompt.includes('未来') || lowerPrompt.includes('futuristic') || lowerPrompt.includes('科技')) {
      personality.futuristic = 0.9;
      personality.minimalism = 0.75;
    }

    if (lowerPrompt.includes('自然') || lowerPrompt.includes('organic')) {
      personality.warmth = 0.85;
      personality.playfulness = 0.65;
      personality.industrial = 0.1;
    }

    if (lowerPrompt.includes('东京') || lowerPrompt.includes('潮牌')) {
      personality.playfulness = 0.8;
      personality.futuristic = 0.7;
      personality.sophistication = 0.65;
    }

    return personality;
  }

  public getAudienceProfile(prompt: string, industry?: IndustryProfile): BrandDNA['audience'] {
    const lowerPrompt = prompt.toLowerCase();
    let ageMin = 18;
    let ageMax = 65;
    let gender = 'all';
    let incomeLevel = 'medium';
    let interests: string[] = ['design', 'quality'];
    let lifestyle = 'modern';

    if (lowerPrompt.includes('高级') || lowerPrompt.includes('luxury') || lowerPrompt.includes('暗黑')) {
      ageMin = 25;
      ageMax = 45;
      incomeLevel = 'high';
      interests = ['luxury', 'design', 'status', 'exclusive'];
      lifestyle = 'premium';
    }

    if (lowerPrompt.includes('机械') || lowerPrompt.includes('科技')) {
      ageMin = 22;
      ageMax = 40;
      gender = 'male';
      interests = ['tech', 'innovation', 'future', 'design'];
      lifestyle = 'tech-forward';
    }

    if (lowerPrompt.includes('极简') || lowerPrompt.includes('苹果')) {
      ageMin = 25;
      ageMax = 50;
      incomeLevel = 'high';
      interests = ['minimalism', 'quality', 'design', 'simplicity'];
      lifestyle = 'intentional';
    }

    if (lowerPrompt.includes('自然') || lowerPrompt.includes('有机')) {
      ageMin = 25;
      ageMax = 55;
      gender = 'female';
      interests = ['nature', 'sustainability', 'wellness', 'authentic'];
      lifestyle = 'mindful';
    }

    return { ageMin, ageMax, gender, incomeLevel, interests, lifestyle };
  }

  private generateBrandName(archetype: string, industry?: IndustryProfile): string {
    const names: Record<string, string> = {
      'the_cold_authority': 'NOIR INDUSTRIES',
      'the_minimal_future': 'PURE LABS',
      'the_warm_creator': 'TERRA ATELIER',
      'the_power_athlete': 'FORCE ATHLETIC',
      'the_luxury_artist': 'SOPHIA ARTISAN',
      'the_tokyo_brand': 'SHIBUYA STREET',
      'the_modern_creator': 'MODERN CRAFT'
    };
    return names[archetype] || 'NEW BRAND';
  }

  private generateTraits(personality: BrandDNA['personality']): BrandTrait[] {
    const traits: BrandTrait[] = [];

    if (personality.coldness > 0.7) {
      traits.push({ name: '冷酷', value: personality.coldness, description: '保持距离的高级感' });
    }
    if (personality.authority > 0.7) {
      traits.push({ name: '权威', value: personality.authority, description: '不容置疑的专业感' });
    }
    if (personality.industrial > 0.7) {
      traits.push({ name: '工业', value: personality.industrial, description: '机械和未来感' });
    }
    if (personality.futuristic > 0.7) {
      traits.push({ name: '未来', value: personality.futuristic, description: '超前的设计理念' });
    }
    if (personality.warmth > 0.7) {
      traits.push({ name: '温暖', value: personality.warmth, description: '亲切的情感连接' });
    }
    if (personality.sophistication > 0.7) {
      traits.push({ name: '高级', value: personality.sophistication, description: '精致和品味' });
    }
    if (personality.minimalism > 0.7) {
      traits.push({ name: '极简', value: personality.minimalism, description: '克制和留白' });
    }

    return traits;
  }

  private generateVisualRules(personality: BrandDNA['personality'], industry?: IndustryProfile): BrandDNA['visualRules'] {
    let spacing: BrandDNA['visualRules']['spacing'] = 'balanced';
    let hierarchy: BrandDNA['visualRules']['hierarchy'] = 'clear';
    let visualBreathing: BrandDNA['visualRules']['visualBreathing'] = 'moderate';
    let focus: BrandDNA['visualRules']['focus'] = 'centered';
    let typographyRhythm: BrandDNA['visualRules']['typographyRhythm'] = 'dynamic';

    if (personality.sophistication > 0.8 || personality.minimalism > 0.8) {
      spacing = 'generous';
      visualBreathing = 'maximal';
    }

    if (personality.authority > 0.8 || personality.coldness > 0.8) {
      hierarchy = 'dramatic';
      focus = 'directional';
      typographyRhythm = 'aggressive';
    }

    if (personality.warmth > 0.8) {
      spacing = 'balanced';
      visualBreathing = 'moderate';
      typographyRhythm = 'calm';
    }

    if (personality.minimalism > 0.85) {
      visualBreathing = 'maximal';
      hierarchy = 'subtle';
    }

    return { spacing, hierarchy, visualBreathing, focus, typographyRhythm };
  }

  private generateColorEmotion(personality: BrandDNA['personality'], archetype: string): BrandDNA['colorEmotion'] {
    let primary = '#1A1A1A';
    let secondary: string[] = ['#333333', '#666666'];
    let accent = '#D4AF37';
    let mood = 'professional';

    if (personality.coldness > 0.7 || personality.authority > 0.7) {
      primary = '#0A0A0A';
      secondary = ['#1A1A2E', '#16213E'];
      accent = '#E94560';
      mood = 'powerful';
    }

    if (personality.minimalism > 0.8) {
      primary = '#FFFFFF';
      secondary = ['#F5F5F5', '#E5E5E5'];
      accent = '#000000';
      mood = 'clean';
    }

    if (personality.warmth > 0.7) {
      primary = '#FDF8F3';
      secondary = ['#8B4513', '#D2B48C'];
      accent = '#654321';
      mood = 'warm';
    }

    if (personality.futuristic > 0.8) {
      primary = '#000000';
      secondary = ['#00FF88', '#0088FF'];
      accent = '#8800FF';
      mood = 'futuristic';
    }

    return { primary, secondary, accent, mood };
  }

  private generateVisualGravity(personality: BrandDNA['personality'], industry?: IndustryProfile): BrandDNA['visualGravity'] {
    let heroWeight = 0.8;
    let productWeight = 0.7;
    let trustWeight = 0.6;
    let ctaWeight = 0.75;

    if (personality.authority > 0.8 || personality.coldness > 0.7) {
      heroWeight = 0.95;
      trustWeight = 0.85;
    }

    if (personality.minimalism > 0.8) {
      heroWeight = 0.9;
      ctaWeight = 0.85;
    }

    if (personality.warmth > 0.7) {
      productWeight = 0.85;
      trustWeight = 0.8;
    }

    return { heroWeight, productWeight, trustWeight, ctaWeight };
  }

  private generateConversionPath(personality: BrandDNA['personality'], archetype: string, industry?: IndustryProfile): string[] {
    if (personality.sophistication > 0.7 || personality.coldness > 0.7) {
      return ['视觉吸引', '品牌信任', '情绪认同', '产品冲动', '立即购买'];
    }

    if (personality.warmth > 0.7) {
      return ['情感连接', '信任建立', '产品体验', '品牌认同', '自然转化'];
    }

    if (personality.futuristic > 0.7) {
      return ['未来吸引', '功能展示', '技术信任', '愿景共鸣', '创新购买'];
    }

    return ['视觉吸引', '产品了解', '信任建立', '情绪认同', '完成购买'];
  }

  private determineLayoutStrategy(personality: BrandDNA['personality'], industry?: IndustryProfile): string {
    if (personality.authority > 0.8) {
      return '品牌压迫感 → 产品信任 → 场景沉浸 → 最后转化';
    }

    if (personality.minimalism > 0.8) {
      return '极简呈现 → 核心聚焦 → 优雅留白 → 精准转化';
    }

    if (personality.warmth > 0.7) {
      return '温暖故事 → 情感连接 → 产品展示 → 信任积累';
    }

    return '经典布局 → 循序渐进 → 平衡节奏 → 自然转化';
  }

  private determinePremiumSpacing(personality: BrandDNA['personality']): number {
    if (personality.sophistication > 0.85 || personality.minimalism > 0.85) {
      return 2;
    }
    if (personality.sophistication > 0.7) {
      return 1.5;
    }
    return 1;
  }
}
