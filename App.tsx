import { OpenCV } from 'react-native-fast-opencv';
import { View, Text } from 'react-native';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    console.log('OpenCV:', OpenCV);
    console.log('OpenCV keys:', Object.keys(OpenCV ?? {}));
  }, []);

  return (
    <View>
      <Text>App iniciado</Text>
    </View>
  );
}
