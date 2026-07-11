import { StyleSheet, Text, View, Image, ScrollView } from 'react-native'
import React from 'react'

import ImgEncabezado from '../../assets/Encabezado/Encabezado.gif'

const Home = () => {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      {/* Encabezado */}
      <Image
        source={ImgEncabezado}
        alt="FondoEncabezado"
        style={styles.ImgEncabezado}
      />
      <View style={styles.menuNav}>
        <Text style={styles.Titulo}>≡</Text>
        <View style={styles.menu}>
          <Text style={styles.item}>Productos</Text>
        </View>
        <View style={styles.menu}>
          <Text style={styles.item}>Galeria</Text>
        </View>
        <View style={styles.menu}>
          <Text style={styles.item}>Contactos</Text>
        </View>
      </View>

      {/* Acá va el contenido de la pantalla */}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.textoFooter}>© 2026 FuncoPop - Todos los derechos reservados</Text>
        <View style={styles.links}>
          <Text style={styles.link}>Instagram</Text>
          <Text style={styles.link}>Twitter</Text>
          <Text style={styles.link}>Contacto</Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default Home

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
  },
  ImgEncabezado: {
    width: '100%',
    height: 250,
  },
  menuNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingVertical: 10,
  },
  Titulo: {
    color: '#fff',
    fontSize: 24,
  },
  menu: {
    paddingHorizontal: 5,
  },
  item: {
    color: '#fff',
    fontSize: 14,
  },
  footer: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 15,
    alignItems: 'center',
  },
  textoFooter: {
    color: '#fff',
    fontSize: 12,
    marginBottom: 8,
  },
  links: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  link: {
    color: '#ccc',
    fontSize: 12,
  },
})