import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Get from './screens/get';
import Post from './screens/post';
import Put from './screens/put';
import Delete from './screens/delete';
import Home from './screens/Home';
import Patch from './screens/patch';

const Stack = createNativeStackNavigator()

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='HOME'>
        <Stack.Screen name='HOME' component={Home} />
        <Stack.Screen name='GET' component={Get} />
        <Stack.Screen name='POST' component={Post} />
        <Stack.Screen name='PUT' component={Put}/>
        <Stack.Screen name='PATCH' component={Patch}/>
        <Stack.Screen name='DELETE' component={Delete} />
      </Stack.Navigator>
    </NavigationContainer>
  )
};


export default App;
