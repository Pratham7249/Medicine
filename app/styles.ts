import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: '700' },
  btn: { backgroundColor: '#2e86de', padding: 12, borderRadius: 8, marginTop: 12, width: '90%', alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '600' },
  btnAlt: { borderColor: '#2e86de', borderWidth: 1, padding: 10, borderRadius: 8, width: '90%', alignItems: 'center' },
  btnAltText: { color: '#2e86de', fontWeight: '600' },
  smallBtn: { padding: 8, borderWidth: 1, borderColor: '#ccc', borderRadius: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, width: '90%', borderRadius: 6, marginTop: 8, color: '#000' },
  card: { padding: 10, borderWidth: 1, borderColor: '#ddd', width: '95%', marginVertical: 6, borderRadius: 6 }
});

export default styles;
