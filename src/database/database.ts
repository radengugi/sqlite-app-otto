import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export const initDB = async () => {
  const db = await SQLite.openDatabase({ name: 'crud.db', location: 'default' });
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT
    );
  `);
  return db;
};

export const getItems = async (db: SQLite.SQLiteDatabase) => {
  const results = await db.executeSql('SELECT * FROM items');
  return results[0].rows.raw();
};

export const insertItem = async (db: SQLite.SQLiteDatabase, name: string, description: string) => {
  await db.executeSql('INSERT INTO items (name, description) VALUES (?, ?)', [name, description]);
};

export const updateItem = async (db: SQLite.SQLiteDatabase, id: number, name: string, description: string) => {
  await db.executeSql('UPDATE items SET name = ?, description = ? WHERE id = ?', [name, description, id]);
};

export const deleteItem = async (db: SQLite.SQLiteDatabase, id: number) => {
  await db.executeSql('DELETE FROM items WHERE id = ?', [id]);
};