import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Navegacion from './Componentes/Navegacion';
import React from 'react';
import { AlumnoProvider } from './context/AlumnoContext';
import AgregarAlumnos from './Pages/AgregarAlumnos';
import ListaAlumno from './Pages/AgregarAlumnos';

export default function App() {
  return (
      <Navegacion></Navegacion>
       <AlumnoProvider>
      <View style={{ marginTop: 40, padding: 10 }}>
        <AgregarAlumnos />
        <ListaAlumno />
      </View>
    </AlumnoProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});