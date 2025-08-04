import React, {useEffect, useState} from 'react';
import {View, Text, Button, Image} from 'react-native';
import auth from '@react-native-firebase/auth';

export default function HomeScreen({navigation}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(setUser);
    return subscriber;
  }, []);

  if (!user) return null;

  return (
    <View style={{padding:20}}>
      <Text>Welcome {user.displayName || user.email}</Text>
      {user.photoURL && <Image source={{uri: user.photoURL}} style={{width:100, height:100, borderRadius:50}} />}
      <Button title="Logout" onPress={() => auth().signOut().then(()=>navigation.replace("Login"))} />
    </View>
  );
}
