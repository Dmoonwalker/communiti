import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';

interface Message {
  id: string;
  text: string;
  time: string;
  avatarText: string;
  isMyMessage: boolean;
}

interface ChatTabProps {
  messages: Message[];
}

export default function ChatTab({ messages }: ChatTabProps) {
  return (
    <View style={styles.tabContent}>
      <View style={styles.chatContainer}>
        <ScrollView style={styles.chatMessages}>
          {messages.map((message) => (
            <View key={message.id} style={[styles.message, message.isMyMessage && styles.myMessage]}>
              {!message.isMyMessage && (
                <View style={styles.messageAvatar}>
                  <Text style={styles.messageAvatarText}>{message.avatarText}</Text>
                </View>
              )}
              <View style={styles.messageContent}>
                <Text style={styles.messageText}>{message.text}</Text>
                <Text style={styles.messageTime}>{message.time}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
        <View style={styles.chatInput}>
          <TextInput
            style={styles.chatInputField}
            placeholder="Type a message..."
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.sendButton}>
            <Text style={styles.sendButtonText}>📎</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    padding: 16,
  },
  chatContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    height: 400,
  },
  chatMessages: {
    flex: 1,
    padding: 16,
  },
  message: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  myMessage: {
    justifyContent: 'flex-end',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  messageAvatarText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  messageContent: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 12,
  },
  messageText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 12,
    color: '#999',
  },
  chatInput: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  chatInputField: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#34B233',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    fontSize: 16,
  },
});
