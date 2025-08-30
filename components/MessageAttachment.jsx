import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const MessageAttachment = ({ fileName, fileType, fileSize, isMe, onPress }) => {
  const getFileIcon = () => {
    switch (fileType) {
      case 'pdf':
        return 'picture-as-pdf';
      case 'excel':
        return 'table-chart';
      default:
        return 'attach-file';
    }
  };

  const getFileColor = () => {
    switch (fileType) {
      case 'pdf':
        return '#FF5722';
      case 'excel':
        return '#4CAF50';
      default:
        return '#757575';
    }
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[
        styles.attachmentContainer,
        isMe ? styles.myAttachmentContainer : styles.otherAttachmentContainer
      ]}>
        <View style={styles.attachmentContent}>
          <View style={[styles.iconContainer, { backgroundColor: getFileColor() + '20' }]}>
            <Icon
              name={getFileIcon()}
              size={24}
              color={getFileColor()}
            />
          </View>
          <View style={styles.fileInfo}>
            <Text style={styles.fileName} numberOfLines={1}>
              {fileName}
            </Text>
            <Text style={styles.fileSize}>
              {fileSize}
            </Text>
          </View>
          <Icon
            name="download"
            size={20}
            color="#757575"
            style={styles.downloadIcon}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  attachmentContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    marginVertical: 4,
    maxWidth: 280,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  myAttachmentContainer: {
    alignSelf: 'flex-end',
    backgroundColor: '#E3F2FD',
  },
  otherAttachmentContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5F5F5',
  },
  attachmentContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  fileSize: {
    fontSize: 12,
    color: '#757575',
  },
  downloadIcon: {
    marginLeft: 8,
  },
});

export default MessageAttachment;