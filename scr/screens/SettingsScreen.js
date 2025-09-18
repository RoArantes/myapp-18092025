import React, { useState } from 'react';
import { View, Text, Switch } from 'react-native';

export default function SettingsScreen() {
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22 }}>Configurações</Text>
      <Text>Alternar tema escuro:</Text>
      <Switch value={darkTheme} onValueChange={setDarkTheme} />
    </View>
  );
}
