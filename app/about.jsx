import { StyleSheet, Text, View,useColorScheme } from 'react-native'
import React from 'react'
import {Link} from 'expo-router';
import ThemedView from '../components/ThemedView'
import Spacer from '../components/Spacer'
import ThemedText from '../components/ThemedText'

const About = () => {
   
  return (
    <ThemedView style={[styles.container,
    ]}>
      <ThemedText style={styles.title}>About Page</ThemedText>
    <Link style={styles.link} href="/">
    <ThemedText>Back Home</ThemedText>
    </Link>
    </ThemedView>
  )
}

export default About

const styles = StyleSheet.create({
    container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  link:{
    marginVertical:10,
    borderBottomWidth:1
  }
})