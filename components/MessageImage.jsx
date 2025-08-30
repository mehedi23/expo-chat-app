import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';

const MessageImage = ({ imageUrl, isMe, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.imageContainer, isMe ? styles.myImageContainer : styles.otherImageContainer]}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.messageImage}
          resizeMode="cover"
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 4,
    maxWidth: 250,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  myImageContainer: {
    alignSelf: 'flex-end',
  },
  otherImageContainer: {
    alignSelf: 'flex-start',
  },
  messageImage: {
    width: 250,
    height: 150,
    borderRadius: 12,
  },
});

export default MessageImage;