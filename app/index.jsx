import { StyleSheet, Text } from 'react-native'
import { Link } from 'expo-router'
//theme component
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'
import Spacer from '../components/Spacer'
import ThemedText from '../components/ThemedText'

export default function Page() {
  return (
    <ThemedView style={styles.container}>
      <ThemedLogo/>
      <Spacer height={20}/>
      <ThemedText style={styles.title} title={true}>The Number 1</ThemedText>
    <Spacer height={20}/>
     <ThemedText>Reading List App</ThemedText>
     <Spacer />
      <Link href="/login" style={styles.link}>
      <ThemedText>Login Page</ThemedText>
      </Link>
      <Link href="/register" style={styles.link}>
  
       <ThemedText>Register Page</ThemedText>
      </Link>

    </ThemedView>
  )
}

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
  
  card: {
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 5,
    elevation: 5, // For Android
    shadowColor: '#000', // For iOS
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
   link: {
    marginVertical: 10,
    borderBottomWidth: 1
  }
})