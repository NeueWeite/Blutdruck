import { Button,StyleSheet, Text, View, FlatList, Pressable } from 'react-native';
import * as SQLite from 'expo-sqlite';
import React, { useEffect, useState } from 'react';

export default function Uebersicht(props)
{
  const database = SQLite.openDatabaseSync('blutdruck.db');
  const [daten, setDaten] = useState([]);
  
  
  async function loadData() {  

    console.log("Bin in loadData");
    const allRows = await database.getAllAsync('SELECT * FROM messwerte order by datum desc, uhrzeit desc');
    //const allRows = await database.getAllAsync('SELECT name FROM sqlite_master');
    console.log(allRows);
    setDaten(allRows)
      for (const row of allRows) {
        console.log(row);
       }
    //navigation.navigate('uebersicht', {daten})
    //console.log(daten)
}

  const renderItem = ({ item}) => (
    <View style={styles.row}>
      <Text style={[ {fontSize: 13,width: 81, 
          fontWeight: 'bold', textAlign: 'center', 
          color: 'white' }]}>{item.datum}</Text>      
      <Text style={styles.cell}>{item.uhrzeit}</Text>
      <Text style={styles.cell}>{item.oben}</Text>
      <Text style={styles.cell}>{item.unten}</Text> 
      <Text style={styles.cell}>{item.ruhepuls}</Text> 
    </View>
  );

  return (
    
    <View style={styles.container}>
       <Text style={[styles.headerText, {fontSize: 20}]}>Übersicht</Text>  

       <View style={[styles.row, styles.header]}>
        <View style={styles.cell}>
          <Text style={styles.headerText}>Datum</Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.headerText}>Uhrzeit</Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.headerText}>Systo</Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.headerText}>Dysto</Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.headerText}>Ruhepuls</Text>
        </View>
       </View>
   
     
      <FlatList
        data={daten}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}        
      />      
  

    <View style={styles.viewOben}>
      <Pressable 
         style = {styles.button}
         title="Refresh"          
         onPress={loadData}                           
      > 
      <Text style = {styles.title}>Refresh</Text>                             
      </Pressable>
   </View>
    
</View>   
    
  );

}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "green",
    borderRadius: 0,
    //width: "95%", 
    flex: 1
  },
  button:
  {
    height:'50',
    width: '50%',
    justifyContent:'center',
    textAlign: 'center', 
    borderWidth : 2,
    borderRadius: 10,
    backgroundColor:'green',
    borderColor: 'white',
    marginLeft: '25%', 
 },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    fontWeight: "bold",
    
    
  },
  cell: {
    flex: 1,
    textAlign: "center",
    color:"white",   
    fontWeight: "bold", 
    fontSize: 13,    
    
  },
  header: {
    backgroundColor: "green",
    paddingBottom: 20     
  },
  headerText: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 15,
    paddingTop: 30,
    color: "white"
  },
   viewOben:
   {
      flexDirection: 'row', 
   
      textAlign:'center',
      
   },
   title:
   {
    paddingLeft: '25%',
    alignItems: 'center',
    fontFamily: 'bold',
    fontSize:25,
    color: "white"
   },
  
});