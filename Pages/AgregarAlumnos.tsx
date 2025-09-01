import { View, Text, TextInput, Button, Alert } from 'react-native';
import React, { useState } from 'react';
import { Alumno } from '../Modelos/Alumno';
import { useAlumnos } from '../context/AlumnoContext';

export default function AgregarAlumnos() {
  const [nombreAlumno, setNombreAlumno] = useState('');
  const [emailAlumno, setEmailAlumno] = useState('');
  const [cantidadClase, setCantidadClase] = useState('');

  const { agregarAlumno } = useAlumnos();

  async function handleAgregar() {
    let alumno: Alumno = {
      idAlumno: 0,
      nombreAlumno,
      emailAlumno,
      cantidadClases: parseInt(cantidadClase),
    };

    await agregarAlumno(alumno);
    Alert.alert('Alumno agregado');
    setNombreAlumno('');
    setEmailAlumno('');
    setCantidadClase('');
  }

  return (
    <View>
      <Text>Agregar Alumnos</Text>

      <TextInput
        placeholder="Nombre de Alumno"
        value={nombreAlumno}
        onChangeText={setNombreAlumno}
      />

      <TextInput
        placeholder="Email de Alumno"
        value={emailAlumno}
        onChangeText={setEmailAlumno}
      />

      <TextInput
        placeholder="Cantidad de clase del Alumno"
        value={cantidadClase}
        onChangeText={setCantidadClase}
        keyboardType="numeric"
      />

      <Button title="Agregar Alumno" onPress={handleAgregar} />
    </View>
  );
}