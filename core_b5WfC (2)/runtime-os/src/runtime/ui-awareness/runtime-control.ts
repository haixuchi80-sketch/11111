
import { UI_MAP, UIComponent, UIEvent, mapUserIntentToUIAction, getUIComponent } from './ui-map';

export interface RuntimeControlAction {
  id: string;
  type: 'control' | 'query' | 'update';
  target: string;
  action: string;
  data?: any;
  timestamp: number;
}

export interface RuntimeControlResponse {
  success: boolean;
  message: string;
  data?: any;
  actions?: RuntimeControlAction[];
}

export class RuntimeControlLayer {
  private uiState: Record&lt;string, any&gt; = {};
  private actionHistory: RuntimeControlAction[] = [];

  constructor() {
    this.initializeUIState();
  }

  private initializeUIState() {
    for (const [id, component] of Object.entries(UI_MAP)) {
      this.uiState[id] = { ...component.state };
    }
  }

  public processUserIntent(intent: string): RuntimeControlResponse {
    const actions = mapUserIntentToUIAction(intent);
    
    if (actions.length === 0) {
      return {
        success: false,
        message: '无法识别用户意图，请用更明确的语言描述'
      };
    }

    const executedActions: RuntimeControlAction[] = [];
    
    for (const actionString of actions) {
      const [componentId, actionName] = actionString.split('.');
      const action = this.executeAction(componentId, actionName, intent);
      if (action) {
        executedActions.push(action);
      }
    }

    return {
      success: true,
      message: `已执行 ${executedActions.length} 个动作`,
      actions: executedActions,
      data: {
        currentState: this.getSnapshot()
      }
    };
  }

  private executeAction(componentId: string, actionName: string, intent: string): RuntimeControlAction | null {
    const component = getUIComponent(componentId);
    if (!component) {
      console.warn(`Component ${componentId} not found`);
      return null;
    }

    if (!component.actions.includes(actionName)) {
      console.warn(`Action ${actionName} not found on ${componentId}`);
      return null;
    }

    const action: RuntimeControlAction = {
      id: `action-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'control',
      target: componentId,
      action: actionName,
      data: this.extractActionData(intent, actionName, component),
      timestamp: Date.now()
    };

    this.updateUIState(componentId, actionName, action.data);
    this.actionHistory.push(action);

    return action;
  }

  private extractActionData(intent: string, actionName: string, component: UIComponent): any {
    const lowerIntent = intent.toLowerCase();
    
    switch (actionName) {
      case 'changePrimaryColor':
        return { color: this.extractColor(intent) || '#6366f1' };
      case 'changeAccentColor':
        return { color: this.extractColor(intent) || '#8b5cf6' };
      case 'changeBackgroundColor':
        return { color: this.extractColor(intent) || '#050507' };
      case 'changeFontFamily':
        return { fontFamily: this.extractFontFamily(intent) || 'sans' };
      case 'changeBorderRadius':
        return { borderRadius: this.extractBorderRadius(intent) || 'md' };
      case 'search':
        return { searchTerm: this.extractSearchTerm(intent) };
      case 'filterCategory':
        return { category: this.extractCategory(intent) };
      case 'selectTemplate':
        return { templateId: this.extractTemplateId(intent) };
      default:
        return {};
    }
  }

  private extractColor(intent: string): string | null {
    const colors: Record&lt;string, string&gt; = {
      '黑色': '#000000',
      '白色': '#ffffff',
      '红色': '#ef4444',
      '蓝色': '#3b82f6',
      '绿色': '#22c55e',
      '黄色': '#eab308',
      '紫色': '#a855f7',
      '粉色': '#ec4899',
      '橙色': '#f97316',
      '靛蓝': '#6366f1',
      '黑金': '#000000',
      '黑白': '#000000'
    };

    for (const [name, hex] of Object.entries(colors)) {
      if (intent.includes(name)) {
        return hex;
      }
    }

    return null;
  }

  private extractFontFamily(intent: string): string | null {
    const fonts: Record&lt;string, string&gt; = {
      '无衬线': 'sans',
      '衬线': 'serif',
      '等宽': 'mono',
      'Playfair': 'playfair',
      'Grotesk': 'grotesk',
      'Inter': 'sans'
    };

    for (const [name, fontFamily] of Object.entries(fonts)) {
      if (intent.includes(name)) {
        return fontFamily;
      }
    }

    return null;
  }

  private extractBorderRadius(intent: string): string | null {
    const radii: Record&lt;string, string&gt; = {
      '无': 'none',
      '小': 'sm',
      '中': 'md',
      '大': 'lg',
      '圆形': 'full'
    };

    for (const [name, radius] of Object.entries(radii)) {
      if (intent.includes(name)) {
        return radius;
      }
    }

    return null;
  }

  private extractSearchTerm(intent: string): string {
    return intent;
  }

  private extractCategory(intent: string): string {
    const categories = ['全部', '餐饮美食', '科技数码', '服装配饰', '园艺绿植', '其他'];
    
    for (const category of categories) {
      if (intent.includes(category)) {
        return category;
      }
    }

    return '全部';
  }

  private extractTemplateId(intent: string): string | null {
    return null;
  }

  private updateUIState(componentId: string, actionName: string, data: any) {
    if (!this.uiState[componentId]) {
      this.uiState[componentId] = {};
    }

    switch (actionName) {
      case 'open':
        this.uiState[componentId].isOpen = true;
        break;
      case 'close':
        this.uiState[componentId].isOpen = false;
        break;
      case 'toggle':
        this.uiState[componentId].isOpen = !this.uiState[componentId].isOpen;
        break;
      case 'changePrimaryColor':
        if (data?.color) {
          this.uiState[componentId].primaryColor = data.color;
        }
        break;
      case 'changeAccentColor':
        if (data?.color) {
          this.uiState[componentId].accentColor = data.color;
        }
        break;
      case 'changeBackgroundColor':
        if (data?.color) {
          this.uiState[componentId].backgroundColor = data.color;
        }
        break;
      case 'changeFontFamily':
        if (data?.fontFamily) {
          this.uiState[componentId].fontFamily = data.fontFamily;
        }
        break;
      case 'changeBorderRadius':
        if (data?.borderRadius) {
          this.uiState[componentId].borderRadius = data.borderRadius;
        }
        break;
      case 'search':
        if (data?.searchTerm) {
          this.uiState[componentId].searchTerm = data.searchTerm;
        }
        break;
      case 'filterCategory':
        if (data?.category) {
          this.uiState[componentId].selectedCategory = data.category;
        }
        break;
    }
  }

  public getSnapshot(): Record&lt;string, any&gt; {
    return JSON.parse(JSON.stringify(this.uiState));
  }

  public getComponentState(componentId: string): any {
    return this.uiState[componentId] || null;
  }

  public getActionHistory(): RuntimeControlAction[] {
    return [...this.actionHistory];
  }

  public reset() {
    this.initializeUIState();
    this.actionHistory = [];
  }
}
