import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Accontcomponents } from '../src/components/accontcomponents';
import { Bottomviewcomponent } from '../src/components/bottomviewcomponent';
const profilescreen = () => {
  const selector = useSelector(state => state.authentication.currentlogin);
  return (
    <View style={styles.maincontainer}>
   <ScrollView>
     <View style={styles.topProfile}>
            <Image
              source={require('../assets/icon.png')}
              style={styles.profileImage}
            />
    
            <Text style={styles.nameText}>
              {selector?.name || 'Guest User'}
            </Text>
    
            <Text style={styles.emailText}>
              {selector?.email || 'No Email'}
            </Text>
          </View>
    <Accontcomponents/>
   </ScrollView>
    
<Bottomviewcomponent/>
    </View>
  );
};

export default profilescreen;

const styles = StyleSheet.create({
    maincontainer:{ backgroundColor: '#fff', flex: 1, paddingHorizontal:10 },
    topProfile: {
    alignItems: 'center',
    margin: 10,
    backgroundColor: '#fff',
    paddingVertical: hp('2%'),
    borderRadius: 15,
    elevation: 5,
  },

  profileImage: {
    width: wp('10%'),
    height: hp('5%'),
    marginBottom: 10,
  },

  nameText: {
    fontSize: hp('2.5%'),
    fontWeight: 'bold',
    color: '#333',
  },

  emailText: {
    fontSize: hp('2%'),
    color: '#777',
  },
});
