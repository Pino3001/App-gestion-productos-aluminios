import React from 'react';
import { View } from 'react-native';
import {  Text, Switch } from 'react-native-paper';

interface Icons {
    leftIcon: () => React.ReactNode;
    rigthIcon: () => React.ReactNode;
}

interface InteruptorProps {
    label: string;
    icons: Icons;
    value: any;
    onValueChange: () => void;
}

const Interuptor = ({label, icons, value, onValueChange} : InteruptorProps) => {

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
      <Text style={{ fontSize: 16, marginRight: 30 }}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center'}} >
        {icons.leftIcon ? icons.leftIcon() : null}
        <Switch
          value={value}
          onValueChange={onValueChange}
        />
        {icons.rigthIcon ? icons.rigthIcon() : null}
      </View>
    </View>
  );
};

export default Interuptor;