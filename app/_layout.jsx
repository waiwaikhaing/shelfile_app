 import { Stack } from 'expo-router'

// export default function Layout() {
//   return <Stack />
// }

import { StyleSheet, Text, View,useColorScheme } from 'react-native'
import React from 'react'
import {Colors } from "../constants/Colors"

import { StatusBar } from "expo-status-bar"

const RootLayout = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.Light

  return (
    <>
    <StatusBar value = "auto"/>

    <Stack screenOptions={{
      headerStyle:{backgroundColor: theme.navBackground},
      headerTintColor: theme.title
    }}>
        <Stack.Screen name="(auth)"
        options={{headerShown: false}} /> 

      <Stack.Screen name="index"
        options={{title:'Home'}} /> 

      {/* <Stack.Screen name="about"
        options={{title:'About'}} />
      <Stack.Screen name="contact"
        options={{title:'Contact', 
        headerShown:true}} /> */}
    </Stack>
    </>
  )
}

export default RootLayout

const styles = StyleSheet.create({})
