import React, { useEffect, useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabase("mydb.db");

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Tabelle anlegen und Beispieldaten einfügen
    db.transaction((tx) => {
      tx.executeSql(
        "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, age INT, city TEXT);"
      );

      // Dummy-Daten einfügen (nur wenn leer)
      tx.executeSql("DELETE FROM users"); // fürs Testen immer neu
      tx.executeSql("INSERT INTO users (name, age, city) VALUES (?, ?, ?)", ["Alice", 25, "Berlin"]);
      tx.executeSql("INSERT INTO users (name, age, city) VALUES (?, ?, ?)", ["Bob", 30, "Hamburg"]);
      tx.executeSql("INSERT INTO users (name, age, city) VALUES (?, ?, ?)", ["Clara", 28, "München"]);
    });

    // Daten abfragen
    db.transaction((tx) => {
      tx.executeSql("SELECT id, name, age, city FROM users;", [], (_, { rows }) => {
        setData(rows._array); // Array von Objekten
      });
    });
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, { flex: 2 }]}>{item.name}</Text>
      <Text style={[styles.cell, { flex: 1 }]}>{item.age}</Text>
      <Text style={[styles.cell, { flex: 2 }]}>{item.city}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Kopfzeile */}
      <View style={[styles.row, styles.header]}>
        <Text style={[styles.cell, { flex: 2, fontWeight: "bold" }]}>Systolisch</Text>
        <Text style={[styles.cell, { flex: 1, fontWeight: "bold" }]}>Dystolisch</Text>
        <Text style={[styles.cell, { flex: 2, fontWeight: "bold" }]}>Ruhepuls</Text>
      </View>

      {/* FlatList mit mehreren Spalten */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row", // Spalten nebeneinander
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  header: {
    backgroundColor: "#eee",
  },
  cell: {
    fontSize: 16,
    paddingHorizontal: 8,
  },
});
