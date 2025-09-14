import { Button, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/core';
import Switcher from '../components/Switcher';


const ScreenOne = () => {

  const navigation = useNavigation();

  const handleGoToScreenOnePress = () =>
    navigation.navigate('ScreenTwo');

  const handleGoToHomeScreenPress = () =>
    navigation.navigate('Home');

  return (
    <View style={{flex: 1}}>
      <View>
        <Text style={{ fontWeight: '700', fontSize: 24, textAlign: 'center'}}>Screen One</Text>
      </View>
      <Button title='GoTo Scren Two' onPress={handleGoToScreenOnePress} />
      <Button title='GoTo Home Scren' onPress={handleGoToHomeScreenPress} />

      <View>
        <Switcher />
      </View>
    </View>
  )
}

export default ScreenOne;