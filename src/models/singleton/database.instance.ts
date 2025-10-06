import * as SQLite from 'expo-sqlite';
import { DATABASE_NAME } from '../../utils/variables/tiposDB';

class Database {
  private static instance: SQLite.SQLiteDatabase;

  static getInstance(): SQLite.SQLiteDatabase {
    if (!Database.instance) {
      Database.instance = SQLite.openDatabaseSync(DATABASE_NAME);
      console.log('Nueva instancia de BD creada');
    }
    return Database.instance;
  }
}

export const db = Database.getInstance();