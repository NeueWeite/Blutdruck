import React, { useEffect, useState } from 'react';
import { StyleSheet, KeyboardAvoidingView, Platform, Button,
      TextInput, Text, View, Pressable } from 'react-native';
import * as SQLite from 'expo-sqlite';
import {datum} from '/Users/bernhardwille/React/Blutdruck/components/datum.js';
import {datumShortDate, datumShortTime} from '/Users/bernhardwille/React/Blutdruck/components/datumShort.js';





export default function ErfassenScreen(props) {
  const navigation = props.navigation
  const [inputs, setInputs] = useState({ tag: '', uhrzeit: '', syst: '', dyst: '', ruhepuls: '' });
  const [savedValues, setSavedValues] = useState([]);
  const [daten, setDaten] = useState([]);
  let w1;
  let w2;
  let w3;
  let date;
  let time;
  const database = SQLite.openDatabaseSync('blutdruck.db'); 

  
  
  
  
  const handleChange = (name, value) => {    
    setInputs((prev) => ({ ...prev, [name]: value }));
    //setInputs((prev) => ({ ...prev, tag: datumShortDate() })); 
    //setInputs((prev) => ({ ...prev, uhrzeit: datumShortTime() }));
    //setInputs((prev) => ({ ...prev, tag: 30012026 })); 
    //setInputs((prev) => ({ ...prev, uhrzeit: 2102 }));
    
  };

  let spChars = /^[0-9]{2,3}$/; 

  const clearFields = () => {
    setSavedValues((prev) => [...prev, inputs]);
    // Felder leeren
    setInputs({  syst: '', dyst: '', ruhepuls: '' });
  };

  useEffect(() => {
    initDB(); 
     
  savedValues.forEach((inputs, index) =>
   {
    w1 = inputs.input1;
    w2 = inputs.input2;
    w3 = inputs.input3;      
    //console.log(savedValues);
    //returnValues(w1,w2,w3);   
    setSavedValues([]); 
  });
}, [inputs]);

function returnValues(tag, uhrzeit, w1, w2, w3)
{ 
  console.log(inputs); 
  console.log(tag + "->" + uhrzeit + "->" + w1 + "->" + w2+ "->"+ w3);
}

function initDB()
{
  //console.log("Bin in initDB");
    database.runSync(  
   'CREATE TABLE IF NOT EXISTS messwerte (id	INTEGER  PRIMARY KEY AUTOINCREMENT NOT NULL,	datum	TEXT NOT NULL,	uhrzeit	TEXT,	oben	INTEGER NOT NULL,	unten	INTEGER NOT NULL,	ruhepuls	INTEGER NOT NULL)'
  );
}

  async function loadData() {  

    //console.log("Bin in loadData");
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




 async function saveData()
 {           
    if (inputs.syst.length === 0 || inputs.dyst.length === 0 || inputs.ruhepuls.length === 0)
    {
      alert("Keine leeren Felder");
      clearFields();  
      //initDB();
      loadData();   
     
      return;
    }  
    if (!spChars.test(inputs.syst) || !spChars.test(inputs.dyst || !spChars.test(inputs.ruhepuls)))
    {
      alert("unrealistische Werte");
      clearFields();
      return;
    }      

    //returnValues(inputs.tag, inputs.uhrzeit, inputs.syst, inputs.dyst, inputs.ruhepuls)       

    clearFields();   
    
    //console.log(datum()); 
    //console.log(datumShortDate());  
    //console.log(datumShortTime()); 

    if (!database) {
      console.warn('Database not ready yet!');
  return;
}

try {
    const result = await database.runAsync( 'INSERT INTO messwerte (datum, uhrzeit, oben, unten, ruhepuls) VALUES (?, ?, ?, ?, ?)',
        [datumShortDate(), datumShortTime(), inputs.syst, inputs.dyst, inputs.ruhepuls]
      );
     //console.log('Insert result:', result);
    } catch(err){
      console.error(' Fehler beim Insert:', err);
    }

    //const result = await database.runAsync('insert into messwerte (datum, uhrzeit,oben, unten, ruhepuls) VALUES (?, ?,  ?, ?, ?)', datumShortDate(), datumShortTime(),inputs.input1, inputs.input2, inputs.input3);
    
    //result.lastInsertRowId;

    loadData();
    
    navigation.navigate('erfassen')
}
 return (

  <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboard}
  >  

  <View style={styles.container}>

     <Text style={ {color: 'white', fontSize: 35,  top: 60, right: 0 } }>Neuer Eintrag</Text>

        <View style={styles.viewOben}>
           <View style={{ width: 240, height: 50,   justifyContent: 'center'}}>
              <Text style={{ textAlign: 'center', color: 'white', fontSize: 16, fontWeight: 'bold'}}>{datum()}</Text>
          </View> 
        </View> 

    <View style={styles.viewOben}>    
      <View style={{ width: 130, height: 50,  justifyContent: 'center'}}>
          <Text style={styles.textStyle}>Systolisch:</Text>
      </View>

      <View style={{ width: 200, height: 50, }}>
        <TextInput
          placeholder="hoher Wert"
          value={inputs.syst}
          onChangeText={(text) => handleChange('syst', text)}
          style={styles.input} 
        />
      </View>
    </View> 

    <View style={styles.viewOben}>
      <View style={{ width: 130, height: 50,  justifyContent: 'center'}}>
         <Text style={styles.textStyle}>Diastolisch:</Text>
      </View>

       <View style={{ width: 200, height: 50, }}>
        <TextInput
          placeholder="niedriger Wert"
          value={inputs.dyst}
          onChangeText={(text) => handleChange('dyst', text)}
          style={styles.input} 
        />
      </View>
    </View>   

    <View style={styles.viewOben}>
      <View style={{ width: 130, height: 50,  justifyContent: 'center'}}>
         <Text style={styles.textStyle}>Ruhepuls:</Text>
      </View>

       <View style={{ width: 200, height: 50, }}>
        <TextInput
          placeholder="Ruhepuls"
          value={inputs.ruhepuls}
          onChangeText={(text) => handleChange('ruhepuls', text)}
          style={styles.input} 
        />
      </View>
    </View>  

  <View style={styles.viewOben}>
      <Pressable 
         style = {styles.button}
         title="Speichern und Leeren"          
         onPress={saveData}                           
      > 
      <Text style = {styles.title}>OK</Text>                             
      </Pressable>
   </View>  
   
       
  </View>

   </KeyboardAvoidingView> 
   
  ); 
  
}

const styles = StyleSheet.create
({

   title:
   {
    paddingLeft: '35%',
    alignItems: 'center',
    fontFamily: 'bold',
    fontSize:25,
   },

   viewOben:
   {
      flexDirection: 'row', 
   
      textAlign:'center',
      
   },

   viewButton:
   {
      paddingLeft:'100%',
   },

   textStyle:
   {
        color: 'white', 
        fontSize: 20, 
        fontWeight: 'bold'
   },
  
  container: {
    flex: 2,
    flexDirection: 'row', // Ausrichtung der Hauptachse
    justifyContent: 'center', // Anordnung der Elemente auf der Hauptachse
    alignItems: 'center', // Anordnung auf Querachse
    flexWrap: 'wrap',
    alignContent: 'center',
    gap: 35,
    backgroundColor: 'white',
    borderWidth:0,
    borderRadius:2,  
    backgroundColor: 'blue'     
   
  },  

  input:
  {
    borderWidth: 0,
    borderColor:'white',
    borderRadius: 5,
    height: '80%',
    width: '80%',
    marginTop: 5,
    marginLeft: 10,
    paddingTop: 0,
    fontSize:25,
    backgroundColor: 'white',  
    textAlignVertical: 'top',
    textAlign:'center'     
  },
   
  
  subcontainer: {
    width: '100%',
    height: '100',
    backgroundColor: 'lightgreen', 
    flex:1,
    borderWidth : 0, 
  },  
  contentInput:
  {
    height: 150,    
  },
  back:
  {
    position: 'absolute',
    top:60,
    left: 30,
  },
  text:
   {
    fontSize: 20, 
    color: 'blue',
    textAlign: 'left',
    padding:10
  },

button:
{
 height:'50',
 width: '50%',
 justifyContent:'center',
 textAlign: 'center', 
 borderWidth : 3,
 borderRadius: 10,
 backgroundColor:'white',
 borderColor: 'darkslateblue',
 marginLeft: '25%',
 color:"white"
 
}, 
keyboard:
{
  flex: 1 
},

next: {
   position: 'absolute',
   bottom: 60,
   textAlign: 'center',
   flex: 1, 
 },
});
