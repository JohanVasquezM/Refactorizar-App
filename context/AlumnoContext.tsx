import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alumno } from '../Modelos/Alumno';

type AlumnoContextType = {
  alumnos: Alumno[];
  listarAlumnos: () => Promise<void>;
  agregarAlumno: (alumno: Alumno) => Promise<void>;
  eliminarAlumno: (idAlumno: number) => Promise<void>;
};

const AlumnoContext = createContext<AlumnoContextType | undefined>(undefined);

export const AlumnoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);

  //Listar alumnos
  const listarAlumnos = async () => {
    try {
      const response = await fetch('http://192.168.0.7:5000/alumno', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      setAlumnos(data);
    } catch (error) {
      console.error('Error al listar alumnos', error);
    }
  };

  //Agregar alumno
  const agregarAlumno = async (alumno: Alumno) => {
    try {
      const response = await fetch('http://192.168.0.7:5000/alumno', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alumno),
      });
      if (response.ok) {
        await listarAlumnos(); // refrescar lista
      }
    } catch (error) {
      console.error('Error al agregar alumno', error);
    }
  };

  //Eliminar alumno
  const eliminarAlumno = async (idAlumno: number) => {
    try {
      const response = await fetch(`http://192.168.0.7:5000/alumno/${idAlumno}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        await listarAlumnos(); // refrescar lista
      }
    } catch (error) {
      console.error('Error al eliminar alumno', error);
    }
  };

  useEffect(() => {
    listarAlumnos();
  }, []);

  return (
    <AlumnoContext.Provider value={{ alumnos, listarAlumnos, agregarAlumno, eliminarAlumno }}>
      {children}
    </AlumnoContext.Provider>
  );
};

export const useAlumnos = () => {
  const context = useContext(AlumnoContext);
  if (!context) {
    throw new Error('useAlumnos debe usarse dentro de un AlumnoProvider');
  }
  return context;
};