import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{uri: 'https://i.pinimg.com/736x/fd/29/84/fd298408990865d5d44b2c0866c64dab.jpg'}} style={styles.avatar}/>
        <Text style={styles.title}>Ivy Ditzenberger</Text>
        <Text style={styles.jobTitle}>Student</Text>
        <Text style={styles.contact}>I'm Ivy, a media arts & science major at IUI.</Text>
                <Text style={styles.contact}>Currently, I am in my senior year</Text>
        <Text style={styles.contact}>I love bugs</Text>
        <Text style={styles.contact}>I don't have a gallbladder</Text>
        <Text style={styles.contact}>I used to be in the top 70 in ultimate tic-tac-toe</Text>
      </View>
          </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b7f3dcff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    backgroundColor: '#178accff',
    borderRadius: 12,
    padding: 20,
    allignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
    height: 400,
    width: 300,
        alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 50,
    marginBottom: 15,
        alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
        alignItems: 'center',
    justifyContent: 'center',
  },
  jobTitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 15,
        alignItems: 'center',
    justifyContent: 'center',
  },
  contact: {
    fontSize: 11,
    color: '#555',
    marginTop: 5,
        alignItems: 'center',
    justifyContent: 'center',
  }
});
