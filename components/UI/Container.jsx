import React from 'react'
import { View } from 'react-native'

const Container = ({ children , ...props}) => {

  return (
    <View 
        {...props}
        style={{ flex: 1, paddingHorizontal: 15, ...props.style }}
    >
      {children}
    </View>
  )
}

export default Container