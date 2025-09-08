import React, {useState} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';
 const CounterApp =() =>{
   const [count, setCount] = useState(0);
   
   return(
     <View style={styles.container}>
       <Text style={styles.title}>Counter App
       </Text>
       <Text style={styles.counter}>{count}
       </Text>
       <View style={styles.buttonContainer}>
         <Button title="Increment" onPress={()=> setCount(count +1)}/>
         <Button title="Decrement" onPress={()=> setCount(count -1)}/>
         </View>
         </View>
         
         );
 };
 
 const styles =StyleSheet.creat({container:{flex:1,justifyContent:'center', alignItems: 'center', background: 'khaki'
   
 },
 title:{fontSize: 28, fontWeight: 'bold', marginBottom: 20},
 counter: {fontSize: 24, marginVertical: 10},
 buttonContainer: {flexDirection: 'row', gap:10}
   
 });
 export default CounterApp;