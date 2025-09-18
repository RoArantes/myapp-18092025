import React, { useState } from 'react';
import { View, Text, Button, TextInput, FlatList, Alert } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [pets, setPets] = useState([]);
  const [petName, setPetName] = useState('');
  const [loading, setLoading] = useState(false);

  function addPet() {
    if (!petName) {
      Alert.alert('Campo obrigatório', 'Digite o nome do pet!');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setPets([...pets, { id: Date.now().toString(), name: petName }]);
      setPetName('');
      setLoading(false);
    }, 500);
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 28 }}>Banho e Tosa</Text>
      <TextInput
        placeholder="Nome do Pet"
        value={petName}
        onChangeText={setPetName}
        style={{ borderBottomWidth: 1, marginBottom: 10 }}
        accessible={true}
      />
      <Button title={loading ? 'Adicionando...' : 'Adicionar Pet'} onPress={addPet} disabled={loading} />
      <FlatList
        data={pets}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 8, borderBottomWidth: 1 }}>
            <Text>{item.name}</Text>
            <Button title="Detalhes" onPress={() => navigation.navigate('Details', { id: item.id, name: item.name })} />
          </View>
        )}
      />
      <Button title="Configurações" onPress={() => navigation.navigate('Settings')} />
    </View>
  );
}
