import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { currentuser } from '../../redux/slice/authslice';
import { useNavigation } from '@react-navigation/native';
export const Accontcomponents = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const handleLogout = () => {
    dispatch(currentuser());
    navigation.replace('login');
  };

  return (
    <View>
      <View style={styles.accountview}>
        <Text style={{ fontWeight: '500', marginBottom: 8 }}>Account</Text>

        <View style={styles.subview}>
          <View style={styles.profileview}>
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>My Profile</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </View>
          <View style={styles.line}></View>
          <TouchableOpacity style={styles.profileview} >
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>My Order</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.line}></View>
          <TouchableOpacity style={styles.profileview}onPress={()=>{navigation.replace("wishlistscreen")}}>
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>My Wishlist</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.line}></View>
          <TouchableOpacity style={styles.profileview} onPress={()=>{navigation.replace("cartscsreen")}}>
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>My Cart</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.secondview}>
        <Text style={{ fontWeight: '500', marginBottom: 8 }}>Payments</Text>

        <View
          style={{
            backgroundColor: '#fff',
            elevation: 5,
            height: hp('11%'),
            borderRadius: 15,
            padding: 10,
          }}
        >
          <TouchableOpacity style={styles.profileview} onPress={()=>{navigation.replace("orders")}}> 
            <View style={styles.profilesubview} >
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>Order History</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.line}></View>
          <View style={styles.profileview}>
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>Payment Methods</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.secondview}>
        <Text style={{ fontWeight: '500', marginBottom: 8 }}> Security</Text>

        <View
          style={{
            backgroundColor: '#fff',
            elevation: 5,
            height: hp('11%'),
            borderRadius: 15,
            padding: 10,
          }}
        >
          <View style={styles.profileview}>
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>Change Password</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </View>
          <View style={styles.line}></View>
          <View style={styles.profileview}>
            <View style={styles.profilesubview}>
              <Image
                source={require('../../assets/icon.png')}
                style={styles.lefticonpngs}
              />
              <Text style={{ fontSize: 12 }}>Setting</Text>
            </View>

            <View>
              <Image
                source={require('../../assets/right.png')}
                style={styles.righticonpngs}
              />
            </View>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.botontext}> Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  accountview: {
    backgroundColor: '#fff',
    elevation: 5,
    height: hp('30%'),
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
  },
  profileview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  profilesubview: { flexDirection: 'row', alignItems: 'center' },
  lefticonpngs: { width: wp('5%'), height: hp('2%'), tintColor: '#1e11e2' },
  righticonpngs: { width: wp('5%'), height: hp('3%'), tintColor: '#8b8585' },

  secondview: {
    backgroundColor: '#fff',
    elevation: 5,
    height: hp('20%'),
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#e01c5d',
    alignItems: 'center',
    justifyContent: 'center',
    width: '50%',
    alignSelf: 'center',
    height: 45,
    borderRadius: 10,
    marginBottom: 60,
  },
  botontext: { fontSize: 18, fontWeight: '500', color: 'white' },
  line: {
    backgroundColor: '#8b8282',
    width: '100%',
    alignSelf: 'center',
    height: hp('0.1%'),
    marginBottom: hp('1%'),
  },
  subview: {
    backgroundColor: '#fff',
    elevation: 5,
    height: hp('21%'),
    borderRadius: 15,
    padding: 10,
  },
});
