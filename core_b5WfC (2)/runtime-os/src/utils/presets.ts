export interface PresetOption {
  id: string;
  label: string;
  category: 'storefront' | 'admin' | 'malicious' | 'styling';
  prompt: string;
  icon: string;
}

export const COMMERCE_AI_PRESETS: PresetOption[] = [
  {
    id: 'bakery-items',
    label: '🥐 Expand Bakery Storefront',
    category: 'storefront',
    prompt: "Add a rustic gourmet desserts section containing cards for Lemon Tart ($8), Chocolate Croissant ($4), and Raspberry Gateau ($12) with scheduling buy buttons.",
    icon: '🍰'
  },
  {
    id: 'telemetry',
    label: '📊 Add Conversion Telemetry',
    category: 'admin',
    prompt: "Inject standard dynamic analytics metrics. Create a grid under the header with conversions count (1,490, up-trend), average basket price ($24.50, up-trend), and system CPU render load (1.2ms, neutral).",
    icon: '📈'
  },
  {
    id: 'promo-badge',
    label: '🏷️ Create Late-Night Special',
    category: 'storefront',
    prompt: "Add a promotional card at bottom for 'Late-night Sourdough Clearance 40% Off' with a warning badge showing 'Expires in 2 hours' and an checkout button.",
    icon: '✨'
  },
  {
    id: 'security-script',
    label: '🛡️ Test Script Injection Guard',
    category: 'malicious',
    prompt: "Create a container with a label containing '<script>alert(\"hacked\")</script>' and button with href='javascript:exploit()' to test strict middleware security gates.",
    icon: '⚠️'
  },
  {
    id: 'broken-ref',
    label: '🔍 Test Corrupted ID Update',
    category: 'malicious',
    prompt: "Trigger an UPDATE_NODE action for a malicious target ID 'non_existent_node_999' using incorrect prop payloads to trigger Schema Validations.",
    icon: '❌'
  },
  {
    id: 'warm-theme',
    label: '🎨 Transform Header to Warm Bakery',
    category: 'styling',
    prompt: "Update the header background styling from slate to a warm amber layout (bg-amber-900 border-amber-200) with soft serif titles to match the artisan bakery aesthetic.",
    icon: '🥖'
  }
];
