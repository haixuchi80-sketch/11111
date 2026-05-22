/**
 * Manages collections of subsciptions disposers safely
 */
export class SubscriptionRegistry {
  private disposers: (() => void)[] = [];

  public register(disposer: () => void) {
    this.disposers.push(disposer);
  }

  public disposeAll() {
    this.disposers.forEach(fn => {
      try {
        fn();
      } catch (e) {
        console.error('Failed disposing active event listener', e);
      }
    });
    this.disposers = [];
  }
}
