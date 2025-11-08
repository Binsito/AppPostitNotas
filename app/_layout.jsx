import { Stack } from "expo-router";

const RootLayout = () => {
  return <Stack 
    screenOptions={{
      headerStyle : {
        backgroundColor: '#3f3d3bff'
      },
      headerTintColor: '#fff',
      headerTitleStyle : {
        fontSize:20,
        fontWeight: 'bold'
      },
      contentStyle: {
        paddingHorizontal: 10,
        paddingTop:10,
        backgroundColor: '#fff'
      }
    }}
  >
    <Stack.Screen name='index' options={{ title: 'Inicio'}} />
    <Stack.Screen name='notes' options={{headerTitle: 'Notas'}} />
  </Stack>;
}

export default RootLayout