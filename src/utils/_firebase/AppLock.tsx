import React, { useEffect, useState, ReactElement } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Button } from 'react-native';
import { doc, getDoc, onSnapshot, DocumentSnapshot } from 'firebase/firestore';
import { dbf } from '../../../firebaseConfig';

// Definición de tipos mejorada
interface ClientData {
  esta_pago: boolean;
  fecha_vencimiento?: {
    toDate: () => Date;
  };
  nombre_cliente?: string;
}

interface AppLockStatus {
  loading: boolean;
  blocked: boolean;
  error: string | null;
  clientData: ClientData | null;
  lastUpdate: Date | null;
}

const AppLock: React.FC<{ children: React.ReactNode }> = ({ children }): ReactElement => {
  const [status, setStatus] = useState<AppLockStatus>({
    loading: true,
    blocked: false,
    error: null,
    clientData: null,
    lastUpdate: null
  });

  const checkPaymentStatus = async (): Promise<void> => {
    try {
      setStatus(prev => ({ ...prev, loading: true, error: null }));
      
      const docRef = doc(dbf, "clientes", "cliente");
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        throw new Error('Documento del cliente no encontrado');
      }

      const data = docSnap.data() as ClientData;
      
      setStatus({
        loading: false,
        blocked: data.esta_pago !== true,
        error: null,
        clientData: data,
        lastUpdate: new Date()
      });

    } catch (error) {
      setStatus({
        loading: false,
        blocked: true,
        error: error instanceof Error ? error.message : 'Error desconocido',
        clientData: null,
        lastUpdate: null
      });
    }
  };

  useEffect(() => {
    checkPaymentStatus();
    const unsubscribe = onSnapshot(doc(dbf, "clientes", "cliente"), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as ClientData;
        setStatus(prev => ({
          ...prev,
          blocked: data.esta_pago !== true,
          clientData: data,
          lastUpdate: new Date()
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  if (status.loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.text}>Verificando estado de la cuenta...</Text>
      </View>
    );
  }

  if (status.blocked) {
    return (
      <View style={styles.container}>
        <Text style={styles.blockedTitle}>ACCESO RESTRINGIDO</Text>
        {status.error ? (
          <Text style={styles.errorText}>Error: {status.error}</Text>
        ) : (
          <>
            <Text style={styles.text}>
              Hola, {status.clientData?.nombre_cliente || 'Cliente'}
            </Text>
            <Text style={styles.text}>
              Su suscripción {status.clientData?.esta_pago === false ? 'no está al día' : 'no pudo ser verificada'}.
            </Text>
            {status.clientData?.fecha_vencimiento && (
              <Text style={styles.text}>
                Fecha de vencimiento: {status.clientData.fecha_vencimiento.toDate().toLocaleDateString('es-AR')}
              </Text>
            )}
          </>
        )}
        <Button 
          title="Reintentar conexión" 
          onPress={checkPaymentStatus}
        />
      </View>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f8f9fa'
  },
  blockedTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#dc3545',
    marginBottom: 16,
    textAlign: 'center'
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 8,
    color: '#212529'
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 8,
    color: '#dc3545'
  }
});

export default AppLock;