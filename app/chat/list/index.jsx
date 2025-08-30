import { chatData } from '@/constants/chats'
import { colors } from '@/constants/theme'
import { Link } from 'expo-router'
import { useState } from 'react'
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const List = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredChats = chatData.filter(chat => 
    chat.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.latestMessage.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const renderChatItem = (chat) => {
    return (
      <Link key={chat.id} href={`/chat/conversation?userId=${chat.userId}`} asChild>
        <TouchableOpacity style={styles.chatItem}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: chat.userImage }} style={styles.avatar} />
          </View>
          <View style={styles.chatContent}>
            <View style={styles.chatHeader}>
              <Text style={styles.userName}>{chat.userName}</Text>
              <Text style={styles.messageTime}>{chat.messageTime}</Text>
            </View>
            <View style={styles.messageContainer}>
              <Text style={styles.latestMessage} numberOfLines={1}>
                {chat.latestMessage}
              </Text>
              <View style={styles.messageStatus}>
                {!chat.isRead && <View style={styles.unreadDot} />}
                {chat.isRead && <Text style={styles.readIcon}>✓</Text>}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Link>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search messages..."
          placeholderTextColor="#999"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>
      <ScrollView style={styles.chatList}>
        {filteredChats.map(renderChatItem)}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#f8f8f8',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    color: colors.text,
  },
  chatList: {
    flex: 1,
  },
  chatItem: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  avatarContainer: {
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
  },
  chatContent: {
    flex: 1,
    justifyContent: 'center',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  messageTime: {
    fontSize: 12,
    color: '#999',
  },
  messageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  latestMessage: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    marginRight: 10,
  },
  messageStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginRight: 5,
  },
  readIcon: {
    fontSize: 12,
    color: '#999',
  },
})

export default List