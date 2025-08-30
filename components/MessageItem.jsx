import React from 'react';
import { StyleSheet, View } from 'react-native';
import withMessageRenderer from './withMessageRenderer';

const MessageItem = ({ message, renderMessageContent, renderTimestamp }) => {
  return (
    <View style={[
      styles.messageContainer,
      message?.isMe ? styles.myMessageContainer : styles.otherMessageContainer
    ]}>
      {renderMessageContent()}
      {renderTimestamp()}
    </View>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    marginVertical: 2,
    paddingHorizontal: 16,
    paddingTop: 15,
  },
  myMessageContainer: {
    alignItems: 'flex-end',
  },
  otherMessageContainer: {
    alignItems: 'flex-start',
  },
});

export default withMessageRenderer(MessageItem);