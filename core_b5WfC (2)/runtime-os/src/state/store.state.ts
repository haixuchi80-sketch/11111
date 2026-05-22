export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category?: string;
  rating?: number;
}

export interface StoreState {
  brand: {
    name: string;
    slogan: string;
    industry: string;
    style: string;
  };

  theme: {
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
    cardBgColor: string;
    textColor: string;
    fontFamily: string;
    styleType: string;
    borderRadius: string;
  };

  products: Product[];

  layout: {
    sections: string[];
  };

  sections: Array<{
    id: string;
    type: string;
    title: string;
    content?: string;
    productIds?: string[];
  }>;
}

export const INITIAL_STORE_STATE: StoreState = {
  brand: {
    name: "My Store",
    slogan: "Quality products you'll love",
    industry: "general",
    style: "modern"
  },
  theme: {
    primaryColor: "#111827",
    accentColor: "#6B7280",
    backgroundColor: "#FFFFFF",
    cardBgColor: "#F9FAFB",
    textColor: "#111827",
    fontFamily: "grotesk",
    styleType: "minimal",
    borderRadius: "none"
  },
  products: [],
  layout: {
    sections: []
  },
  sections: []
};
