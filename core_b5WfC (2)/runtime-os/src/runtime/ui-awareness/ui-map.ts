
export interface UIComponent {
  id: string;
  name: string;
  type: 'button' | 'modal' | 'panel' | 'page' | 'menu' | 'form' | 'cart' | 'theme' | 'preview' | 'editor' | 'gallery' | 'drawer' | 'popup';
  description: string;
  actions: string[];
  state: Record&lt;string, any&gt;;
}

export interface UIEvent {
  id: string;
  name: string;
  type: 'click' | 'open' | 'close' | 'toggle' | 'update' | 'select' | 'change';
  target: string;
  data?: any;
}

export const UI_MAP: Record&lt;string, UIComponent&gt; = {
  themeEngine: {
    id: 'themeEngine',
    name: '主题引擎',
    type: 'theme',
    description: '管理店铺主题，包括颜色、字体、圆角等',
    actions: ['changePrimaryColor', 'changeAccentColor', 'changeBackgroundColor', 'changeFontFamily', 'changeBorderRadius', 'applyTheme'],
    state: {
      primaryColor: '#6366f1',
      accentColor: '#8b5cf6',
      backgroundColor: '#050507',
      cardBgColor: '#111115',
      textColor: '#fafafa',
      fontFamily: 'sans',
      borderRadius: 'md'
    }
  },
  templateGallery: {
    id: 'templateGallery',
    name: '模板库',
    type: 'gallery',
    description: '浏览和选择 Premium 模板',
    actions: ['open', 'close', 'search', 'filterCategory', 'selectTemplate', 'previewTemplate'],
    state: {
      isOpen: false,
      searchTerm: '',
      selectedCategory: '全部',
      activeTemplate: null
    }
  },
  cartDrawer: {
    id: 'cartDrawer',
    name: '购物车',
    type: 'cart',
    description: '管理购物车和结账流程',
    actions: ['open', 'close', 'addItem', 'removeItem', 'updateQuantity', 'clearCart', 'checkout', 'placeOrder'],
    state: {
      isOpen: false,
      items: [],
      checkoutStep: 'idle',
      shippingForm: { name: '', phone: '', address: '' }
    }
  },
  livePreview: {
    id: 'livePreview',
    name: '实时预览',
    type: 'preview',
    description: '实时显示店铺预览',
    actions: ['refresh', 'toggleFullscreen', 'changeViewport', 'export'],
    state: {
      viewport: 'desktop',
      isFullscreen: false,
      lastUpdated: null
    }
  },
  chatWorkspace: {
    id: 'chatWorkspace',
    name: '聊天工作区',
    type: 'panel',
    description: '与 AI 聊天生成和修改店铺',
    actions: ['sendMessage', 'clearHistory', 'loadHistory', 'toggleAutoScroll'],
    state: {
      messages: [],
      isLoading: false,
      autoScroll: true
    }
  },
  componentRenderer: {
    id: 'componentRenderer',
    name: '组件渲染器',
    type: 'editor',
    description: '渲染和编辑店铺组件',
    actions: ['addComponent', 'removeComponent', 'moveComponent', 'editComponent', 'toggleComponent'],
    state: {
      components: [],
      selectedComponent: null,
      editMode: false
    }
  },
  visualBlockInspector: {
    id: 'visualBlockInspector',
    name: '视觉区块检查器',
    type: 'panel',
    description: '检查和编辑视觉区块',
    actions: ['selectBlock', 'editBlock', 'deleteBlock', 'duplicateBlock'],
    state: {
      selectedBlock: null,
      isVisible: false
    }
  },
  deploymentPopup: {
    id: 'deploymentPopup',
    name: '部署弹窗',
    type: 'popup',
    description: '部署店铺到线上',
    actions: ['open', 'close', 'deploy', 'cancel'],
    state: {
      isOpen: false,
      deploymentStatus: 'idle',
      deploymentUrl: null
    }
  },
  googleDriveCockpit: {
    id: 'googleDriveCockpit',
    name: 'Google Drive 控制台',
    type: 'panel',
    description: '管理 Google Drive 集成',
    actions: ['connect', 'disconnect', 'upload', 'download', 'listFiles'],
    state: {
      isConnected: false,
      files: []
    }
  }
};

export const UI_ACTION_MAPPING: Record&lt;string, string[]&gt; = {
  '打开模板库': ['templateGallery.open'],
  '选择模板': ['templateGallery.selectTemplate'],
  '关闭模板库': ['templateGallery.close'],
  '打开购物车': ['cartDrawer.open'],
  '关闭购物车': ['cartDrawer.close'],
  '添加购物车': ['cartDrawer.addItem'],
  '清空购物车': ['cartDrawer.clearCart'],
  '去结算': ['cartDrawer.checkout'],
  '切换主题': ['themeEngine.applyTheme'],
  '改变颜色': ['themeEngine.changePrimaryColor'],
  '改变字体': ['themeEngine.changeFontFamily'],
  '打开部署': ['deploymentPopup.open'],
  '关闭部署': ['deploymentPopup.close'],
  '部署': ['deploymentPopup.deploy'],
  '刷新预览': ['livePreview.refresh'],
  '全屏预览': ['livePreview.toggleFullscreen'],
  '发送消息': ['chatWorkspace.sendMessage'],
  '清空聊天': ['chatWorkspace.clearHistory']
};

export function mapUserIntentToUIAction(intent: string): string[] {
  const lowerIntent = intent.toLowerCase();
  const actions: string[] = [];

  for (const [phrase, mappedActions] of Object.entries(UI_ACTION_MAPPING)) {
    if (lowerIntent.includes(phrase.toLowerCase())) {
      actions.push(...mappedActions);
    }
  }

  if (actions.length === 0) {
    return ['chatWorkspace.sendMessage'];
  }

  return actions;
}

export function getUIComponent(id: string): UIComponent | null {
  return UI_MAP[id] || null;
}

export function getAllUIComponents(): UIComponent[] {
  return Object.values(UI_MAP);
}
