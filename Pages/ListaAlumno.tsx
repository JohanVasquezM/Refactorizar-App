import { View, Text, FlatList, Button } from 'react-native';
import React from 'react';
import { useAlumnos } from '../context/AlumnoContext';

export default function ListaAlumno() {
  const { alumnos, eliminarAlumno } = useAlumnos();

  return (
    <View>
      <Text>Listado de Alumnos</Text>
      {alumnos.length === 0 ? (
        <Text>Información Cargando...</Text>
      ) : (
        <FlatList
          data={alumnos}
          keyExtractor={(item) => item.idAlumno.toString()}
          renderItem={({ item }) => (
            <View style={{ marginBottom: 10 }}>
              <Text>Nombre Alumno: {item.nombreAlumno}</Text>
              <Text>Email Alumno: {item.emailAlumno}</Text>
              <Text>Cantidad Clase: {item.cantidadClases}</Text>
              <Button
                title="Eliminar"
                color="red"
                onPress={() => eliminarAlumno(item.idAlumno)}
              />
            </View>
          )}
        />
      )}
    </View>
  );
}