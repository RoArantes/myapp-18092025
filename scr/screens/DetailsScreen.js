import React from 'react';
import { View, Text, Button } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { id, name } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22 }}>Detalhes do Pet</Text>
      <Text>ID: {id}</Text>
      <Text>Nome: {name}</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}
