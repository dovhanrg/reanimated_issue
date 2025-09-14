import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ScreenOne from '../screens/ScreenOne';
import ScreenTwo from '../screens/ScreenTwo';


const Tab = createBottomTabNavigator();

const TabsNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name={'ScreenOne'} component={ScreenOne} options={{headerTitle: '', tabBarLabel: 'Title'}} />
      <Tab.Screen name={'ScreenTwo'} component={ScreenTwo} options={{headerTitle: '', tabBarLabel: 'Title'}} />
    </Tab.Navigator>
  )
}

export default TabsNavigator;