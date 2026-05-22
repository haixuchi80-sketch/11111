import { StoreState, Product, INITIAL_STORE_STATE } from '../../state/store.state';
import { BrandDNAEngine } from '../brand-dna/brand-dna-engine';
import { AestheticEngine } from '../aesthetic-engine/aesthetic-engine';
import { LayoutIntelligence } from '../layout-intelligence/layout-intelligence';
import { IndustryCognitionEngine } from '../industry-cognition/industry-cognition';
import { StoreIntelligenceEngine } from '../store-intelligence/store-intelligence';

export class StoreStateGenerator {
  private brandDNAEngine: BrandDNAEngine = new BrandDNAEngine();
  private aestheticEngine: AestheticEngine = new AestheticEngine();
  private layoutIntelligence: LayoutIntelligence = new LayoutIntelligence();
  private industryCognition: IndustryCognitionEngine = new IndustryCognitionEngine();
  private storeIntelligence: StoreIntelligenceEngine = new StoreIntelligenceEngine();

  public async generateStoreState(prompt: string): Promise<StoreState> {
    // STEP 1: Industry Cognition
    const industry = this.industryCognition.analyzeIndustry(prompt);

    // STEP 2: Brand DNA
    const brandDNA = await this.brandDNAEngine.generateDNA(prompt);

    // STEP 3: Aesthetic Rules
    const aestheticRules = this.aestheticEngine.generateRules(brandDNA);

    // STEP 4: Layout
    const layoutPlan = this.layoutIntelligence.generateLayout(brandDNA);

    // STEP 5: Store Sections
    const storeSections = this.storeIntelligence.generateStoreSections(brandDNA);

    // Build StoreState
    const state: StoreState = {
      ...INITIAL_STORE_STATE,
      brand: {
        name: brandDNA.name,
        slogan: `${brandDNA.name} - Quality you can trust`,
        industry: industry.type,
        style: brandDNA.visualRules.spacing
      },
      theme: {
        primaryColor: brandDNA.colorEmotion.primary,
        accentColor: brandDNA.colorEmotion.accent,
        backgroundColor: brandDNA.personality.coldness > 0.5 ? '#121212' : '#FFFFFF',
        cardBgColor: brandDNA.personality.coldness > 0.5 ? '#1C1C1E' : '#F9FAFB',
        textColor: brandDNA.personality.coldness > 0.5 ? '#E5E5E7' : '#111827',
        fontFamily: brandDNA.visualRules.typographyRhythm === 'aggressive' ? 'playfair' : 'grotesk',
        styleType: brandDNA.personality.minimalism > 0.7 ? 'minimal' : 'modern',
        borderRadius: brandDNA.personality.minimalism > 0.7 ? 'none' : 'md'
      },
      products: this.generateSampleProducts(brandDNA, industry),
      layout: {
        sections: storeSections.map(s => s.type)
      },
      sections: storeSections.map((s, i) => ({
        id: s.id,
        type: s.type,
        title: s.name,
        content: s.purpose
      }))
    };

    return state;
  }

  private generateSampleProducts(brandDNA: any, industry: any): Product[] {
    const baseProducts: Product[] = [
      {
        id: 'p1',
        name: 'Premium Product 1',
        price: 99,
        originalPrice: 149,
        description: 'High-quality product with premium materials and craftsmanship.',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
        category: 'Featured'
      },
      {
        id: 'p2',
        name: 'Premium Product 2',
        price: 129,
        originalPrice: 179,
        description: 'Expertly designed and built to last a lifetime.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        category: 'Popular'
      }
    ];

    return baseProducts;
  }
}
