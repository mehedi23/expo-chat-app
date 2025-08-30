import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MessageAttachment from './MessageAttachment';
import MessageImage from './MessageImage';

const withMessageRenderer = (WrappedComponent) => {
  return (props) => {
    const { message, ...otherProps } = props;

    // Add null check for message
    if (!message) {
      return null;
    }

    const renderMessageContent = () => {
      switch (message.type) {
        case 'image':
          return (
            <MessageImage
              imageUrl={message.imageUrl}
              isMe={message?.isMe}
              onPress={() => console.log('Image pressed:', message.imageUrl)}
            />
          );
        case 'attachment':
          return (
            <MessageAttachment
              fileName={message.fileName}
              fileType={message.fileType}
              fileSize={message.fileSize}
              isMe={message?.isMe}
              onPress={() => console.log('Attachment pressed:', message.fileName)}
            />
          );
        default:
          // Regular text message
          return (
            <View style={[
              styles.messageBubble,
              message?.isMe ? styles.myMessage : styles.otherMessage
            ]}>
              <Text style={[
                styles.messageText,
                message?.isMe ? styles.myMessageText : styles.otherMessageText
              ]}>
                {message.text}
              </Text>
            </View>
          );
      }
    };

    const renderTimestamp = () => (
      <Text style={[
        styles.timestamp,
        message?.isMe ? styles.myTimestamp : styles.otherTimestamp
      ]}>
        {message.timestamp}
      </Text>
    );

    return (
      <WrappedComponent
        {...otherProps}
        message={message}
        renderMessageContent={renderMessageContent}
        renderTimestamp={renderTimestamp}
      />
    );
  };
};

const styles = StyleSheet.create({
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
    marginVertical: 4,
  },
  myMessage: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  otherMessage: {
    backgroundColor: '#E5E5EA',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: '#FFFFFF',
  },
  otherMessageText: {
    color: '#000000',
  },
  timestamp: {
    fontSize: 12,
    marginTop: 4,
    marginHorizontal: 12,
  },
  myTimestamp: {
    color: '#8E8E93',
    textAlign: 'right',
  },
  otherTimestamp: {
    color: '#8E8E93',
    textAlign: 'left',
  },
});

export default withMessageRenderer;