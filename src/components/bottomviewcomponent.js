import { StyleSheet, Text, View,Image, TouchableOpacity } from 'react-native'
import React from 'react'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

export const Bottomviewcomponent = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.bottomIcon}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        
        <TouchableOpacity onPress={() => navigation.navigate('home')}>
          <Image source={require('../../assets/home.png')} style={styles.bootomimages} />
        </TouchableOpacity>

        <TouchableOpacity onPress={()=>{navigation.navigate("wishlistscreen")}}>
          <Image source={require('../../assets/fav.png')} style={styles.bootomimages} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/home.png')} style={styles.bootomimages} />
        </TouchableOpacity>

        <TouchableOpacity onPress={()=>navigation.navigate("cartscsreen")}> 
          <Image source={require('../../assets/cart.png')} style={styles.bootomimages} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('profilescreen')}>
          <Image source={require('../../assets/icon.png')} style={styles.bootomimages} />
        </TouchableOpacity>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
     bottomIcon: {
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    backgroundColor: '#fff',
    height: hp('7%'),
    width: wp('100'),
    borderRadius: 10,
    justifyContent: 'center',
    elevation: 5,
    paddingHorizontal: 10,
  },
  bootomimages:{ width: wp('6%'), height: hp('3%'), tintColor: '#3b2828' }
})