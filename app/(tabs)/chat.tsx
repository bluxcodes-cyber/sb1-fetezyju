import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Search, Star } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
};

const mockConversations = [
  {
    id: 1,
    name: 'Suporte DRIROAD',
    type: 'Suporte',
    lastMessage: 'Como posso ajudar você hoje?',
    time: '09:00',
    unread: 0,
    avatar: 'SD',
    online: true,
  },
  {
    id: 2,
    name: 'Carlos Silva',
    type: 'Instrutor',
    lastMessage: 'Pronto para a aula de amanhã?',
    time: '14:30',
    unread: 2,
    avatar: 'CS',
    online: true,
  },
  {
    id: 3,
    name: 'João Pereira',
    type: 'Motorista',
    lastMessage: 'Obrigado pela corrida!',
    time: '12:15',
    unread: 0,
    avatar: 'JP',
    online: false,
  },
];

const mockMessages = [
  {
    id: 1,
    text: 'Oi! Tudo bem para a aula de amanhã às 15h?',
    sender: 'other',
    time: '14:25',
  },
  {
    id: 2,
    text: 'Sim! Estou ansioso para praticar baliza',
    sender: 'me',
    time: '14:27',
  },
  {
    id: 3,
    text: 'Perfeito! Vamos focar nisso. Lembre de trazer a documentação',
    sender: 'other',
    time: '14:30',
  },
];

export default function ChatScreen() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchText, setSearchText] = useState('');
  
  const { user } = useAuth();

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Chat</Text>
    </View>
  );

  const ConversationItem = ({ conversation }: { conversation: any }) => (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() => setSelectedConversation(conversation.id)}>
      <View style={styles.conversationAvatar}>
        <Text style={styles.avatarText}>{conversation.avatar}</Text>
        {conversation.online && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName}>{conversation.name}</Text>
          <Text style={styles.conversationTime}>{conversation.time}</Text>
        </View>
        <View style={styles.conversationFooter}>
          <Text style={styles.conversationType}>{conversation.type}</Text>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {conversation.lastMessage}
          </Text>
          {conversation.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{conversation.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const MessageBubble = ({ message }: { message: any }) => (
    <View style={[
      styles.messageBubble,
      message.sender === 'me' ? styles.myMessage : styles.otherMessage
    ]}>
      <Text style={styles.messageText}>{message.text}</Text>
      <Text style={styles.messageTime}>{message.time}</Text>
    </View>
  );

  if (selectedConversation) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.chatHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedConversation(null)}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.chatHeaderName}>Carlos Silva</Text>
          <View style={styles.chatHeaderSpacer} />
        </View>
        
        <ScrollView style={styles.messagesContainer}>
          {mockMessages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </ScrollView>
        
        <View style={styles.messageInputContainer}>
          <TextInput
            style={styles.messageInput}
            placeholder="Digite sua mensagem..."
            value={newMessage}
            onChangeText={setNewMessage}
            placeholderTextColor={colors.darkGray}
            multiline
          />
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={() => setNewMessage('')}>
            <Send size={20} color={colors.secondary} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color={colors.darkGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar conversas..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={colors.darkGray}
          />
        </View>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Conversas</Text>
        
        {mockConversations.map((conversation) => (
          <ConversationItem key={conversation.id} conversation={conversation} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: colors.secondary,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  logoDri: {
    color: colors.white,
  },
  logoRoad: {
    color: colors.primary,
  },
  logoSubtitle: {
    color: colors.white,
    fontSize: 14,
    marginTop: 4,
    opacity: 0.8,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: colors.gray,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginVertical: 16,
  },
  conversationItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  conversationAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.white,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  conversationTime: {
    fontSize: 12,
    color: colors.darkGray,
  },
  conversationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  conversationType: {
    fontSize: 12,
    color: colors.primary,
    backgroundColor: colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 8,
    fontWeight: '600',
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: colors.darkGray,
  },
  unreadBadge: {
    backgroundColor: colors.danger,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  unreadText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.secondary,
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 24,
    color: colors.white,
    fontWeight: 'bold',
  },
  chatHeaderName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
    flex: 1,
  },
  chatHeaderSpacer: {
    width: 40,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gray,
  },
  messageText: {
    fontSize: 16,
    color: colors.secondary,
    lineHeight: 20,
  },
  messageTime: {
    fontSize: 12,
    color: colors.secondary,
    opacity: 0.7,
    marginTop: 4,
  },
  messageInputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.gray,
    alignItems: 'flex-end',
  },
  messageInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});