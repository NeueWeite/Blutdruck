import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator} from '@react-navigation/native-stack';
import { Button,StyleSheet, Text, View } from 'react-native';
import * as Icon from '@expo/vector-icons';
import ErfassenScreen from './screens/Erfassen';
import UebersichtScreen from './screens/Uebersicht';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();



export default function Navigation() {
return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => {
          return {
            tabBarIcon: ({ focused, size, color }) => {
              let icon;
              if (route.name === 'erfassen')
                icon = focused ? 'home' : 'home-outline';
              else if (route.name === 'uebersicht')
                icon = focused ? 'logo-stackoverflow' : 'logo-stackoverflow';
              return (
                <Icon.Ionicons
                  name={icon}
                  size={size}
                  color={color}
                />
              );
            },
            tabBarActiveTintColor: 'orange',            
            tabBarStyle: { backgroundColor: 'aliceblue'},
            headerShown: false,                         
          };
        }}
      >
        <Tab.Screen
          name="erfassen"
          component={ErfassenScreen}
          options={{
            title: 'Erfassen'
          }}
        />
        <Tab.Screen
          name="uebersicht"
          component={UebersichtScreen}          
          options={{
            title: 'Uebersicht',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  ); 


}


const styles = StyleSheet.create
({
    container: {
    flex: 1,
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
});
