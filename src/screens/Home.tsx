import { Text, View } from 'react-native';
import Switcher from '../components/Switcher';


const HomeScreen = () => {
  return (
    <View>
      <Text>
        Home Screen
      </Text>
      <View>
        <Switcher />
      </View>
    </View>
  )
}


export default HomeScreen;