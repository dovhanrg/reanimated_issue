import { Button, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/core';
import Switcher from '../components/Switcher';

const ScreenTwo = () => {
  const navigation = useNavigation();

  const handleGoToScreenOnePress = () =>
    navigation.navigate('ScreenOne');

  const handleGoToHomeScreenPress = () =>
    navigation.navigate('Home');

  return (
    <View>
      <View>
        <Text style={{ fontWeight: '700', fontSize: 24, textAlign: 'center' }}>
          Screen Two
        </Text>
      </View>
      <Button title="GoTo Scren One" onPress={handleGoToScreenOnePress} />
      <Button title="GoTo Home Scren" onPress={handleGoToHomeScreenPress} />
      <View>
        <Switcher />
      </View>
    </View>
  );
};

export default ScreenTwo;
