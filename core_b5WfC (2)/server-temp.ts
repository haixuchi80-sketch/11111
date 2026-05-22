import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(express.json({ limit: "10mb" }));

app.post("/api/generate-shop", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt" });
  }

  const lowerPrompt = prompt.toLowerCase();
  
  let brandName = "My Store";
  let primaryColor = "#111827";
  let accentColor = "#6B7280";
  let backgroundColor = "#FFFFFF";
  let cardBgColor = "#F9FAFB";
  let textColor = "#111827";
  let fontFamily = "grotesk";
  let styleType = "minimal";
  let borderRadius = "none";

  if (lowerPrompt.includes("黑金") || lowerPrompt.includes("暗黑")) {
    brandName = "NOIR INDUSTRIES";
    primaryColor = "#D4AF37";
    accentColor = "#D1A966";
    backgroundColor = "#121212";
    cardBgColor = "#1C1C1E";
    textColor = "#E5E5E7";
    fontFamily = "playfair";
    styleType = "luxury";
    borderRadius = "none";
  } else if (lowerPrompt.includes("北欧") || lowerPrompt.includes("极简") || lowerPrompt.includes("白色")) {
    brandName = "PURE LABS";
    primaryColor = "#000000";
    accentColor = "#4B5563";
    backgroundColor = "#FFFFFF";
    cardBgColor = "#FFFFFF";
    textColor = "#111827";
    fontFamily = "grotesk";
    styleType = "minimal";
    borderRadius = "none";
  } else if (lowerPrompt.includes("粉色") || lowerPrompt.includes("甜美")) {
    brandName = "SWEET HUES";
    primaryColor = "#EC4899";
    accentColor = "#F472B6";
    backgroundColor = "#FFF5F7";
    cardBgColor = "#FFFFFF";
    textColor = "#1F2937";
    fontFamily = "sans";
    styleType = "warm";
    borderRadius = "lg";
  }

  const schema = {
    shopName: brandName,
    shopSlogan: `${brandName} - Quality you can trust`,
    logoText: brandName.toUpperCase(),
    logoStyle: "minimal",
    theme: {
      primaryColor,
      accentColor,
      backgroundColor,
      cardBgColor,
      textColor,
      fontFamily,
      styleType,
      borderRadius
    },
    navigation: [
      { label: "首页", anchor: "hero" },
      { label: "商品", anchor: "products" },
      { label: "关于", anchor: "about" },
      { label: "联系", anchor: "contact" }
    ],
    products: [
      {
        id: "p1",
        name: "Premium Product 1",
        price: 99,
        originalPrice: 149,
        description: "High-quality product with premium materials.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        category: "Featured"
      },
      {
        id: "p2",
        name: "Premium Product 2",
        price: 129,
        originalPrice: 179,
        description: "Expertly designed and built to last.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        category: "Popular"
      }
    ],
    sections: [
      {
        id: "hero",
        type: "hero",
        title: brandName,
        subtitle: "Quality products you'll love",
        alignment: "center"
      },
      {
        id: "products",
        type: "products",
        title: "Our Products",
        productIds: ["p1", "p2"]
      }
    ]
  };

  return res.json({
    explanation: `已为您生成「${brandName}」店铺！`,
    schema
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
      root: "frontend-renderer"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
}

startServer();
