import { RealityBlueprintCore, IdentityVector, SimpleIntent, ProjectionNode, RuntimeNode } from '../../types/runtime';

export class ProjectionCompiler {
  public compile(
    blueprint: RealityBlueprintCore,
    identity: IdentityVector,
    intent: SimpleIntent
  ): ProjectionNode[] {
    const tree: ProjectionNode[] = [];

    tree.push(this.createHeroSection(blueprint, identity, intent));
    tree.push(this.createTrustSection(blueprint, identity));
    tree.push(this.createProductSection(blueprint, intent));
    tree.push(this.createConversionSection(blueprint, identity));
    tree.push(this.createFooterSection(intent));

    return tree;
  }

  public projectionToRuntime(projections: ProjectionNode[]): RuntimeNode[] {
    return projections.map(p => this.convertNode(p));
  }

  private createHeroSection(
    blueprint: RealityBlueprintCore,
    identity: IdentityVector,
    intent: SimpleIntent
  ): ProjectionNode {
    return {
      type: 'hero',
      cognitionRole: 'trust-entry',
      emotionalWeight: identity.luxury > 0.8 ? 0.95 : 0.85,
      projectionStyle: intent.style,
      content: {
        strategy: blueprint.heroStrategy,
        headline: this.getHeadline(intent),
        subheadline: this.getSubheadline(intent)
      },
      children: [
        {
          type: 'cta',
          cognitionRole: 'primary-action',
          emotionalWeight: 0.9,
          projectionStyle: intent.style,
          content: { label: this.getCTALabel(intent.commerceType) }
        }
      ]
    };
  }

  private createTrustSection(
    blueprint: RealityBlueprintCore,
    identity: IdentityVector
  ): ProjectionNode {
    return {
      type: 'trust',
      cognitionRole: 'credibility-build',
      emotionalWeight: 0.75,
      projectionStyle: identity.luxury > 0.8 ? 'luxury-dark' : 'modern',
      content: { structure: blueprint.trustStructure }
    };
  }

  private createProductSection(
    blueprint: RealityBlueprintCore,
    intent: SimpleIntent
  ): ProjectionNode {
    return {
      type: 'products',
      cognitionRole: 'value-showcase',
      emotionalWeight: 0.8,
      projectionStyle: intent.style,
      content: { flow: blueprint.productFlow }
    };
  }

  private createConversionSection(
    blueprint: RealityBlueprintCore,
    identity: IdentityVector
  ): ProjectionNode {
    return {
      type: 'conversion',
      cognitionRole: 'decision-push',
      emotionalWeight: identity.luxury > 0.8 ? 0.85 : 0.7,
      projectionStyle: identity.luxury > 0.8 ? 'luxury-dark' : 'modern',
      content: { flow: blueprint.conversionFlow }
    };
  }

  private createFooterSection(intent: SimpleIntent): ProjectionNode {
    return {
      type: 'footer',
      cognitionRole: 'closure-trust',
      emotionalWeight: 0.5,
      projectionStyle: intent.style,
      content: {}
    };
  }

  private getHeadline(intent: SimpleIntent): string {
    const commerceNames: Record<string, string> = {
      coffee: 'Premium Coffee Experience',
      bakery: 'Artisan Baked Daily',
      fashion: 'Curated Collection',
      tech: 'Next Generation',
      restaurant: 'Dining Excellence',
      pet: 'Premium Pet Care'
    };
    return commerceNames[intent.commerceType] || 'Welcome';
  }

  private getSubheadline(intent: SimpleIntent): string {
    if (intent.style.includes('luxury') || intent.style.includes('dark')) {
      return 'Experience the difference';
    }
    if (intent.style.includes('minimal')) {
      return 'Simple. Beautiful.';
    }
    return 'Discover something special';
  }

  private getCTALabel(commerceType: string): string {
    const ctas: Record<string, string> = {
      coffee: 'Order Now',
      bakery: 'Shop Pastries',
      fashion: 'Explore',
      tech: 'Learn More',
      restaurant: 'Reserve',
      pet: 'Shop Now'
    };
    return ctas[commerceType] || 'Get Started';
  }

  private convertNode(projection: ProjectionNode): RuntimeNode {
    const typeMap: Record<string, string> = {
      'hero': 'container',
      'trust': 'card',
      'products': 'grid',
      'conversion': 'container',
      'footer': 'container',
      'cta': 'button'
    };

    const runtimeType = typeMap[projection.type] || 'container';

    return {
      id: `node_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type: runtimeType as any,
      props: {
        title: projection.content?.headline || projection.type,
        subtitle: projection.content?.subheadline,
        label: projection.content?.label,
        ...projection.content
      },
      children: projection.children?.map(c => this.convertNode(c)) || []
    };
  }
}
