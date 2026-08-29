import { StyleSheet, Text, View } from 'react-native';
export default function Home() { return <View style={styles.root}><Text style={styles.title}>CyberMentor AI</Text><Text style={styles.copy}>Mobile learning arrives in Phase 5.</Text></View>; }
const styles = StyleSheet.create({ root: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#07111f' }, title: { color: '#35d6c4', fontSize: 28, fontWeight: '700' }, copy: { color: '#cbd5e1', marginTop: 12 } });
