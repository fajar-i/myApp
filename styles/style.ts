import { Text, View, Platform, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  container:{
    flex:1
  },
  text:{
    fontSize:200,
    borderWidth:3,
    backgroundColor:"blue",
    borderColor:"red",
    textAlign:"center",
    color: "white"
  }
});