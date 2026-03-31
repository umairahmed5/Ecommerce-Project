import { StyleSheet, Text, View ,TouchableOpacity} from 'react-native'
import React from 'react'

export const Butcartbutton = () => {
  return (
    <View style={styles.btnRow}>
           <TouchableOpacity style={styles.cartBtn} onPress={cartbutton}>
             <Text style={styles.btnText}>Add To Cart</Text>
           </TouchableOpacity>
   
           <TouchableOpacity style={styles.buyBtn}>
             <Text style={styles.btnText}>Buy Now</Text>
           </TouchableOpacity>
         </View>
  )
}

export default Butcartbutton

const styles = StyleSheet.create({
     btnRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#fff',
    elevation: 15,
  },

  cartBtn: {
    width: '48%',
    height: 55,
    backgroundColor: '#333',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  buyBtn: {
    width: '48%',
    height: 55,
    backgroundColor: '#FF7A00',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})