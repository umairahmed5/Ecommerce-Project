import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect ,useState} from 'react'
import { useSelector } from 'react-redux'

const directlogin = ({ navigation }) => {
  const selector = useSelector(state => state.authentication.currentlogin)
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (selector) {
        navigation.replace("home")
      } else {
        navigation.replace("login")
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [selector]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{isLoading ? 'Loading...' : 'Redirecting...'}</Text>
    </View>
  );
}
export default directlogin

const styles = StyleSheet.create({
 
})