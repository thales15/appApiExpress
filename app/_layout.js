import { HeaderTitle } from "@react-navigation/elements";
import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack 
  screenOptions={{
    
    headerTitleAlign: "left",
        headerTintColor:"white",

        headerStyle:{
          backgroundColor:"black",
        }
  }}
  >
    <Stack.Screen
      name="index"
      options={{
        title: "VAI SE FUDER META"
      }}
    />
  </Stack>

}
