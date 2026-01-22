import React,{useState} from 'react';
import { StatusBar, View, Button, Text, TextInput, Alert } from 'react-native';

const Edit = ({navigation, route}) => {
  const[name,setName] = useState(route.params.name);
  const[pic,setPic] = useState(route.params.pic);
  return (
    <View>
      <StatusBar/>
      <Text>Card Name:</Text>
      <TextInput value={name} style={{borderWidth:1}} onChangeText={(text)=>setName(text)}/>
      <Text>Card Pic URL:</Text>
      <TextInput value= {pic} style={{borderWidth:1}} onChangeText={(text)=>setPic(text)}/>
      <Text> </Text>

        <Button
            title="Update"
            onPress={() => {
                fetch(
                    "https://onlinecardappwebservice-justin.onrender.com/updatecard/" +
                    route.params.id,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            card_name: name,
                            card_pic: pic,
                        }),
                    }
                )
                    .then(response => response.json())
                    .then(() => {
                        navigation.navigate('Home');
                    })
                    .catch(() => {
                        Alert.alert("Error", "Failed to update card");
                    });
            }}
        />

      <Text> </Text>
      <Button title='Delete'
      onPress={()=>{
          fetch("https://onlinecardappwebservice-justin.onrender.com/deletecard/" + route.params.id,
              {
                  method:"DELETE",
              }
              )
              .then((response) => {return response.json()})
              .then((myJson) => {
                  navigation.navigate('Home');
              })
        }
      }
      />
    </View>
  );
};

export default Edit;