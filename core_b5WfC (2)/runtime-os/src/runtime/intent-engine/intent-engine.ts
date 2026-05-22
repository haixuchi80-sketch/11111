import { IntentAnalysis, IntentEngine as IntentEngineInterface } from '../../types/runtime';

export interface SimpleIntent {
  style: string;
  emotion: string;
  audience: string;
  brandTone: string;
  commerceType: string;
}

export class IntentEngine implements IntentEngineInterface {
  private commerceMap: Record<string, string> = {
    '咖啡': 'coffee', 'coffee': 'coffee', 'cafe': 'coffee', 'espresso': 'coffee',
    '烘焙': 'bakery', '面包': 'bakery', 'bakery': 'bakery', 'pastry': 'bakery',
    '时尚': 'fashion', '服装': 'fashion', 'fashion': 'fashion', 'clothing': 'fashion',
    '科技': 'tech', '数码': 'tech', 'tech': 'tech', 'digital': 'tech',
    '餐厅': 'restaurant', 'restaurant': 'restaurant', 'food': 'restaurant',
    '健身': 'fitness', 'fitness': 'fitness', 'gym': 'fitness',
    '美妆': 'beauty', '美容': 'beauty', 'beauty': 'beauty', 'cosmetics': 'beauty',
    '书店': 'bookstore', 'bookstore': 'bookstore', 'books': 'bookstore',
    '宠物': 'pet', 'pet': 'pet', '动物': 'pet'
  };

  private styleMap: Record<string, string> = {
    '高端': 'luxury', '奢华': 'luxury', 'luxury': 'luxury', 'premium': 'luxury', '黑金': 'luxury-industrial',
    '暗黑': 'dark', '机能': 'dark-techwear', 'dark': 'dark', 'techwear': 'dark-techwear',
    '极简': 'minimal', '简约': 'minimal', 'minimal': 'minimal', 'clean': 'minimal', '银白': 'minimal-silver',
    '复古': 'vintage', 'vintage': 'vintage', 'retro': 'vintage',
    '未来': 'futuristic', '科幻': 'futuristic', 'futuristic': 'futuristic', 'sci-fi': 'futuristic',
    '自然': 'organic', '有机': 'organic', 'organic': 'organic', 'natural': 'organic'
  };

  public async analyze(prompt: string): Promise<IntentAnalysis> {
    const simple = this.extractSimpleIntent(prompt);
    
    return {
      id: `intent_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      rawPrompt: prompt,
      industry: simple.commerceType,
      brandStyle: simple.style,
      businessModel: this.getBusinessModel(simple.commerceType),
      keyRequirements: ['Complete storefront', 'Brand identity', 'Conversion flow'],
      inferredObjectives: ['Build brand', 'Optimize conversion', 'Create experience'],
      confidence: 0.85,
      simpleIntent: simple
    };
  }

  public extractSimpleIntent(prompt: string): SimpleIntent {
    const lower = prompt.toLowerCase();
    
    let commerceType = 'retail';
    for (const [key, value] of Object.entries(this.commerceMap)) {
      if (lower.includes(key)) {
        commerceType = value;
        break;
      }
    }

    let style = 'modern';
    for (const [key, value] of Object.entries(this.styleMap)) {
      if (lower.includes(key)) {
        style = value;
        break;
      }
    }

    let emotion = 'professional';
    if (style.includes('luxury') || style.includes('dark')) emotion = 'dark-premium';
    else if (style.includes('minimal')) emotion = 'clean-calm';
    else if (style.includes('vintage')) emotion = 'warm-nostalgic';
    else if (style.includes('futuristic')) emotion = 'exciting-innovative';

    let audience = 'general';
    if (style.includes('luxury')) audience = 'premium-adults';
    else if (style.includes('dark')) audience = 'young-male-premium';
    else if (style.includes('minimal')) audience = 'design-conscious';

    let brandTone = 'friendly';
    if (style.includes('luxury')) brandTone = 'high-authority';
    else if (style.includes('dark')) brandTone = 'confident-bold';
    else if (style.includes('minimal')) brandTone = 'clear-direct';

    return { style, emotion, audience, brandTone, commerceType };
  }

  public extractIndustry(prompt: string): string {
    return this.extractSimpleIntent(prompt).commerceType;
  }

  public extractStyle(prompt: string): string {
    return this.extractSimpleIntent(prompt).style;
  }

  public extractRequirements(prompt: string): string[] {
    return ['Complete storefront experience', 'Brand identity', 'Conversion optimization'];
  }

  private getBusinessModel(type: string): string {
    const models: Record<string, string> = {
      coffee: 'Specialty Cafe',
      bakery: 'Artisan Bakery',
      fashion: 'Boutique Retail',
      tech: 'Tech Store',
      restaurant: 'Restaurant',
      fitness: 'Fitness Studio',
      beauty: 'Beauty Shop',
      bookstore: 'Bookstore',
      pet: 'Pet Brand'
    };
    return models[type] || 'Retail Business';
  }
}
