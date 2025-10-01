import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import RequestProductScreen from '../screens/RequestProductScreen';
import DeliveryLocationScreen from '../screens/DeliveryLocationScreen';
import OrderSummaryScreen from '../screens/OrderSummaryScreen';
import OrderStatusScreen from '../screens/OrderStatusScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{  headerShown:false}} />
      <Stack.Screen name="RequestProduct" component={RequestProductScreen} options={{ headerShown:false}} />
      <Stack.Screen name="DeliveryLocation" component={DeliveryLocationScreen} options={{ headerShown:false }} />
      <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} options={{ headerShown:false }} />
      <Stack.Screen name="OrderStatus" component={OrderStatusScreen} options={{ headerShown:false }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown:false }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;