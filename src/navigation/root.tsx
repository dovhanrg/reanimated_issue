import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from '../screens/Home';
import TabsNavigator from './tab';


const RootNavigation = () => {
  const Root = createNativeStackNavigator();


  return (
    <NavigationContainer>
    <Root.Navigator initialRouteName='Tabs'>
      <Root.Screen name={'Tabs'} component={TabsNavigator} />
      <Root.Screen name={'Home'} component={HomeScreen} />
    </Root.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigation;