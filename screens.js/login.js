import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useDispatch, useSelector } from 'react-redux';
import { loginreducer } from '../redux/slice/authslice';

const login = ({ navigation }) => {
  const [email, setemail] = useState('');
  const [Password, setpassword] = useState('');
  const selector = useSelector(state => state.authentication.userdata);
  const dispatch = useDispatch();
  const signupButton = () => {
    if (!email || !Password) {
      alert('enter phone no and password');
      return;
    }
    const checkdata = selector.find(
      data => data.email === email && data.Password === Password,
    );
    if (checkdata) {
      dispatch(loginreducer(checkdata));
      navigation.navigate('home');
    } else {
      alert('wrong Email or password');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topview}>
        <Image
          source={require('../assets/store1.png')}
          style={{ width: wp('17%'), height: hp('9%') }}
        />
        <Text style={{ fontSize: wp('3.6%') }}>Fake{'\n'}Store Api</Text>
      </View>
      <Text style={styles.acctext}>Welcome Back</Text>
      <Text style={{ fontSize: 13, fontWeight: '500', marginBottom: 20 }}>
        Sign in to start your shopping journey
      </Text>
      <View style={styles.input}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.inputicon}
        />
        <TextInput
          onChangeText={setemail}
          placeholder="Enter Email"
          style={{ flex: 1, color: 'black' }}
          placeholderTextColor={'#554e4e'}
        />
      </View>
      <View style={styles.input}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.inputicon}
        />
        <TextInput
          onChangeText={setpassword}
          placeholder="Enter Password"
          style={{ flex: 1, color: 'black' }}
          placeholderTextColor={'#554e4e'}
        />
      </View>

      <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 20 }}>
        <Text>Forgot Password ?</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={signupButton}>
        <Text style={styles.botontext}>Sign in </Text>
        <Image
          source={require('../assets/arrow.png')}
          style={{ width: 20, height: 20, marginTop: 2 }}
        />
      </TouchableOpacity>

      <Text style={{ fontSize: 14, fontWeight: '500', marginBottom: 15 }}>
        Or sign up with:
      </Text>
      <View style={styles.socielsmainview}>
        <View style={[styles.socielview, { marginRight: 10 }]}>
          <Image
            source={require('../assets/gogol.png')}
            style={styles.socielimg}
          />
        </View>
        <View style={styles.socielview}>
          <Image
            source={require('../assets/fb.png')}
            style={styles.socielimg}
          />
        </View>
        <View style={[styles.socielview, { marginLeft: 10 }]}>
          <Image
            source={require('../assets/gogol.png')}
            style={styles.socielimg}
          />
        </View>
      </View>
      <View style={styles.bottomview}>
        <Text style={{ fontWeight: '500' }}>Don't have an account?</Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('signup');
          }}
        >
          <Text style={styles.logintext}>Sign up?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: '6%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#f5f6fa',
  },
  topview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('4%'),
  },
  acctext: { fontSize: 28, fontWeight: 'bold' },
  input: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    height: hp('7.7%'),
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
  },
  inputicon: { width: wp('5%'), height: hp('4%') },
  button: {
    backgroundColor: '#1c67e0',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: hp('7%'),
    borderRadius: 10,
    marginBottom: hp('3%'),
    flexDirection: 'row',
  },
  botontext: { fontSize: 18, fontWeight: '500', color: 'white' },

  socielview: {
    alignItems: 'center',
    justifyContent: 'center',
    width: wp('12%'),
    height: wp('12%'),
    backgroundColor: '#fff',
    borderRadius: 25,
    elevation: 5,
  },
  socielimg: { width: wp('7%'), height: wp('7%') },
  socielsmainview: { flexDirection: 'row', marginBottom: 70 },
  bottomview: { flexDirection: 'row', alignItems: 'center' },
  logintext: { color: '#0b56cf', fontWeight: '500' },
});
