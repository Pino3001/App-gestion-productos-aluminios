interface DatabaseNotifier {
  notifyUpdate(): void;
  registerCallback(callback: () => void): () => void;
}

class DatabaseService implements DatabaseNotifier {
  private static instance: DatabaseService;
  private updateCallbacks: (() => void)[] = [];

  private constructor() {} // Constructor privado para Singleton

  static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  registerCallback(callback: () => void) {
    this.updateCallbacks.push(callback);
    return () => {
      this.updateCallbacks = this.updateCallbacks.filter(cb => cb !== callback);
    };
  }

  notifyUpdate() {
    this.updateCallbacks.forEach(cb => cb());
  }
}

export const databaseService = DatabaseService.getInstance();