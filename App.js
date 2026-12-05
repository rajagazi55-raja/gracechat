import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  Share,
  ScrollView,
} from 'react-native';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const theme = {
    bg: darkMode ? '#071921' : '#F0F2F5',
    card: darkMode ? '#0F2C38' : '#FFFFFF',
    text: darkMode ? '#FFFFFF' : '#111B21',
    subText: darkMode ? '#7FDBDA' : '#667781',
    accent: '#00E5D1',
    myBubble: darkMode ? '#006B76' : '#D9FDD3',
    myBubbleText: darkMode ? '#FFFFFF' : '#111B21',
    border: darkMode ? '#163E4D' : '#E2E8F0',
  };
  const [step, setStep] = useState('phone');
  const [myName, setMyName] = useState('');
  const [myPhone, setMyPhone] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [myBio, setMyBio] = useState('Available on GraceChat');
  const [profilePic, setProfilePic] = useState(null);
  const [isVerified, setIsVerified] = useState(true);

  const [activeTab, setActiveTab] = useState('Chats');
  const [searchText, setSearchText] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);
  const [lockedChatIds, setLockedChatIds] = useState(['2']);
  const [unlockTarget, setUnlockTarget] = useState(null);
  const [pinInput, setPinInput] = useState('');
  const [inputText, setInputText] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [activeCall, setActiveCall] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [myNote, setMyNote] = useState('Chilling on GraceChat 🎵');
  const [editingNote, setEditingNote] = useState(false);
  const [noteInput, setNoteInput] = useState('');

  const [chatList, setChatList] = useState([
    { id: '1', name: 'রাহুল আহমেদ', time: '11:30 PM', unread: 2, color: '#006B76', status: 'online' },
    { id: '2', name: 'সুমাইয়া ইসলাম', time: '10:15 PM', unread: 1, color: '#0284C7', status: 'typing...' },
    { id: '3', name: 'GraceChat Friends Group', time: '9:00 PM', unread: 4, color: '#0D9488', status: 'Rahul, Sumaiya, You' },
  ]);

  const [chatHistory, setChatHistory] = useState({
    '1': [
      { id: 'm1', text: 'হ্যালো! নতুন GraceChat অ্যাপটা কেমন লাগছে?', time: '11:28 PM', isMe: false, image: null, reply: null, reaction: '❤️' },
      { id: 'm2', text: 'দারুণ! এখন সব ফিচার একসাথে আছে।', time: '11:29 PM', isMe: true, image: null, reply: null, reaction: null },
    ],
    '2': [
      { id: 'm1', text: 'নতুন নিউজ ফিড পোস্টটা দেখেছো?', time: '10:15 PM', isMe: false, image: null, reply: null, reaction: null },
    ],
    '3': [
      { id: 'm1', text: 'রাহুল: সবাইকে গ্রুপে স্বাগতম!', time: '9:00 PM', isMe: false, image: null, reply: null, reaction: '👍' },
    ],
  });
  const [postText, setPostText] = useState('');
  const [commentInput, setCommentInput] = useState('');
  const [activePostId, setActivePostId] = useState(null);
  const [feedPosts, setFeedPosts] = useState([
    { id: 'p1', author: 'রাহুল আহমেদ', verified: true, time: '20m ago', text: 'আজকে আবহাওয়াটা খুব সুন্দর! #GraceChat', likes: 45, liked: false, commentsList: [] },
    { id: 'p2', author: 'সুমাইয়া ইসলাম', verified: false, time: '1h ago', text: 'আমার নতুন প্রজেক্টের কাজ শুরু করলাম!', likes: 82, liked: true, commentsList: [] },
  ]);

  const [incomingReqs, setIncomingReqs] = useState([
    { id: 'r1', name: 'সায়ন চ্যাটার্জি', mutual: '14 mutual friends' },
    { id: 'r2', name: 'প্রিয়াঙ্কা দাস', mutual: '6 mutual friends' },
  ]);

  const [closeFriends, setCloseFriends] = useState([
    { id: 'cf1', name: 'রাহুল আহমেদ', isClose: true },
    { id: 'cf2', name: 'সুমাইয়া ইসলাম', isClose: true },
    { id: 'cf3', name: 'তানভীর হাসান', isClose: false },
  ]);
  const [storyText, setStoryText] = useState('');
  const [storyType, setStoryType] = useState('photo');
  const [stories, setStories] = useState([
    { id: 's1', user: 'রাহুল আহমেদ', text: 'Night Ride in Kolkata!', mediaType: 'photo', time: '10m ago', views: 24 },
    { id: 's2', user: 'সুমাইয়া ইসলাম', text: 'GraceChat 30s Video Story!', mediaType: 'video', time: '40m ago', views: 51 },
  ]);

  const [lastSeen, setLastSeen] = useState('Everyone');
  const [readReceipts, setReadReceipts] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [appLock, setAppLock] = useState(false);

  const pickDemoPhoto = (target) => {
    const demoUri = 'https://picsum.photos';
    if (target === 'profile') {
      setProfilePic(demoUri);
      Alert.alert('সফল', 'প্রোফাইল ছবি আপডেট হয়েছে!');
    } else if (target === 'chat' && selectedChat) {
      const imgMsg = { id: Date.now().toString(), text: 'Photo', time: 'Now', isMe: true, image: demoUri, reply: null, reaction: null };
      setChatHistory((prev) => ({ ...prev, [selectedChat.id]: [...(prev[selectedChat.id] || []), imgMsg] }));
    }
  };
  const sendOtp = () => {
    if (!myName.trim() || !myPhone.trim()) {
      return Alert.alert('তথ্য দিন', 'নাম ও ফোন নম্বর লিখুন');
    }
    setStep('otp');
    Alert.alert('OTP', 'কোড 1234 দিন');
  };

  const verifyOtp = () => {
    if (otpInput.trim() === '1234') {
      setStep('app');
    } else {
      Alert.alert('ভুল কোড', 'সঠিক কোড 1234 দিন');
    }
  };
  const handleChatPress = (item) => {
    if (lockedChatIds.includes(item.id)) {
      setUnlockTarget(item);
      setPinInput('');
    } else {
      setSelectedChat(item);
      setChatList((prev) => prev.map((c) => (c.id === item.id ? { ...c, unread: 0 } : c)));
    }
  };

  const toggleChatLock = (id) => {
    if (lockedChatIds.includes(id)) {
      setLockedChatIds(lockedChatIds.filter((x) => x !== id));
      Alert.alert('Unlocked', 'চ্যাট লক খোলা হয়েছে।');
    } else {
      setLockedChatIds([...lockedChatIds, id]);
      Alert.alert('Chat Locked', 'চ্যাটটি PIN (1234) দিয়ে লক করা হয়েছে!');
    }
  };
  const verifyChatPin = () => {
    if (pinInput === '1234' && unlockTarget) {
      setSelectedChat(unlockTarget);
      setChatList((prev) => prev.map((c) => (c.id === unlockTarget.id ? { ...c, unread: 0 } : c)));
      setUnlockTarget(null);
      setPinInput('');
    } else {
      Alert.alert('ভুল PIN', 'সঠিক পিন 1234 দিন');
    }
  };

  const sendMessage = (isVoice = false) => {
    if (!isVoice && !inputText.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      text: isVoice ? 'Voice Message (0:08)' : inputText.trim(),
      time: 'Now',
      isMe: true,
      image: null,
      reply: replyingTo ? replyingTo.text : null,
      reaction: null,
    };
    setChatHistory((prev) => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMsg],
    }));
    setInputText('');
    setReplyingTo(null);
  };

  const reactToMessage = (msgId) => {
    setChatHistory((prev) => ({
      ...prev,
      [selectedChat.id]: prev[selectedChat.id].map((m) =>
        m.id === msgId ? { ...m, reaction: m.reaction ? null : '❤️' } : m
      ),
    }));
  };

  const addPost = () => {
    if (!postText.trim()) return;
    const authorName = myName.trim() || 'You (GraceChat)';
    setFeedPosts([
      { id: Date.now().toString(), author: authorName, verified: isVerified, time: 'Just now', text: postText.trim(), likes: 0, liked: false, commentsList: [] },
      ...feedPosts,
    ]);
    setPostText('');
  };
  const togglePostLike = (id) => {
    setFeedPosts(
      feedPosts.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const addComment = (postId) => {
    if (!commentInput.trim()) return;
    setFeedPosts(
      feedPosts.map((p) =>
        p.id === postId
          ? { ...p, commentsList: [...(p.commentsList || []), { id: Date.now().toString(), user: myName.trim() || 'You', text: commentInput.trim() }] }
          : p
      )
    );
    setCommentInput('');
  };

  const addStory = () => {
    if (!storyText.trim()) return;
    const userName = myName.trim() || 'You (GraceChat)';
    setStories([{ id: Date.now().toString(), user: userName, text: storyText.trim(), mediaType: storyType, time: 'Just now', views: 1 }, ...stories]);
    setStoryText('');
    Alert.alert('Story Shared!', 'আপনার ২৪ ঘণ্টার স্টোরি আপলোড হয়েছে!');
  };
  const acceptFriend = (id, name) => {
    setIncomingReqs(incomingReqs.filter((r) => r.id !== id));
    Alert.alert('Accepted!', name + ' এখন আপনার বন্ধু!');
  };

  const toggleCloseFriend = (id) => {
    setCloseFriends(
      closeFriends.map((c) => (c.id === id ? { ...c, isClose: !c.isClose } : c))
    );
  };

  const shareApp = async () => {
    await Share.share({ message: 'Join me on GraceChat!' });
  };

  const cycleLastSeen = () => {
    if (lastSeen === 'Everyone') setLastSeen('My Contacts');
    else if (lastSeen === 'My Contacts') setLastSeen('Nobody');
    else setLastSeen('Everyone');
  };
  if (step === 'phone' || step === 'otp') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <StatusBar barStyle="light-content" />
        <View style={styles.loginBox}>
          <Text style={styles.loginLogo}>GraceChat</Text>
          <Text style={{ color: theme.subText, textAlign: 'center', marginBottom: 24 }}>
            {step === 'phone' ? 'Chat, Feed, Stories & Friends' : 'Enter OTP (1234)'}
          </Text>
          {step === 'phone' ? (
            <View>
              <TextInput style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} placeholder="আপনার নাম" placeholderTextColor={theme.subText} value={myName} onChangeText={setMyName} />
              <TextInput style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} placeholder="ফোন নম্বর" placeholderTextColor={theme.subText} keyboardType="phone-pad" value={myPhone} onChangeText={setMyPhone} />
              <TouchableOpacity style={styles.primaryBtn} onPress={sendOtp}><Text style={styles.primaryBtnText}>Send OTP</Text></TouchableOpacity>
            </View>
          ) : (
            <View>
              <TextInput style={[styles.input, { backgroundColor: theme.card, color: theme.text, textAlign: 'center', fontSize: 20 }]} placeholder="1234" placeholderTextColor={theme.subText} keyboardType="number-pad" value={otpInput} onChangeText={setOtpInput} />
              <TouchableOpacity style={styles.primaryBtn} onPress={verifyOtp}><Text style={styles.primaryBtnText}>Verify & Login</Text></TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
  if (unlockTarget) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg, justifyContent: 'center', padding: 24 }]}>
        <Text style={[styles.boldText, { color: theme.accent, fontSize: 22, textAlign: 'center', marginBottom: 8 }]}>Locked Chat 🔒</Text>
        <Text style={{ color: theme.subText, textAlign: 'center', marginBottom: 20 }}>Enter PIN (1234) to open {unlockTarget.name}</Text>
        <TextInput style={[styles.input, { backgroundColor: theme.card, color: theme.text, textAlign: 'center', fontSize: 20 }]} placeholder="PIN: 1234" placeholderTextColor={theme.subText} keyboardType="number-pad" secureTextEntry value={pinInput} onChangeText={setPinInput} />
        <TouchableOpacity style={styles.primaryBtn} onPress={verifyChatPin}><Text style={styles.primaryBtnText}>Unlock Chat</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setUnlockTarget(null)} style={{ marginTop: 14, alignItems: 'center' }}><Text style={{ color: theme.subText }}>Cancel</Text></TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (activeCall && selectedChat) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: '#061A23', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 40 }]}>
        <View style={{ width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' }}>GraceChat</Text>
            <Text style={{ color: '#7FDBDA', fontSize: 12, marginTop: 2 }}>🔒 End-to-End Encrypted</Text>
          </View>
          {activeCall === 'Video' ? (
            <View style={{ width: 65, height: 85, backgroundColor: '#0F2C38', borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#00E5D1' }}>
              <Text style={{ color: '#00E5D1', fontSize: 10, fontWeight: 'bold' }}>YOU</Text>
            </View>
          ) : null}
        </View>
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: 110, height: 110, borderRadius: 55, borderWidth: 3, borderColor: '#00E5D1', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F2C38', marginBottom: 16 }}>
            <Text style={{ color: '#FFF', fontSize: 40, fontWeight: 'bold' }}>{selectedChat.name[0]}</Text>
          </View>
          <Text style={{ color: '#FFF', fontSize: 24, fontWeight: 'bold' }}>{selectedChat.name}</Text>
          <Text style={{ color: '#00E5D1', fontSize: 15, marginTop: 6, fontWeight: 'bold' }}>02:45 • {activeCall} Call</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', width: '88%', backgroundColor: '#0F2C38', paddingVertical: 14, borderRadius: 35, borderWidth: 1, borderColor: '#163E4D' }}>
          <TouchableOpacity onPress={() => setIsMuted(!isMuted)} style={{ padding: 12 }}>
            <Text style={{ color: isMuted ? '#EF4444' : '#FFF', fontWeight: 'bold' }}>{isMuted ? 'Unmute' : 'Mute'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveCall(activeCall === 'Video' ? 'Voice' : 'Video')} style={{ backgroundColor: '#00E5D1', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 24 }}>
            <Text style={{ color: '#071921', fontWeight: 'bold' }}>{activeCall === 'Video' ? 'Cam On' : 'Video'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setActiveCall(null); setIsMuted(false); }} style={{ backgroundColor: '#EF4444', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 24 }}>
            <Text style={{ color: '#FFF', fontWeight: 'bold' }}>End</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  if (selectedChat) {
    const msgs = chatHistory[selectedChat.id] || [];
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <View style={[styles.chatHeader, { backgroundColor: theme.card }]}>
          <TouchableOpacity onPress={() => setSelectedChat(null)}><Text style={styles.backBtn}>← Back</Text></TouchableOpacity>
          <View style={[styles.flex1, { marginLeft: 10 }]}>
            <Text style={[styles.boldText, { color: theme.text }]} numberOfLines={1}>{selectedChat.name}</Text>
            <Text style={{ color: theme.accent, fontSize: 12 }}>● {selectedChat.status}</Text>
          </View>
          <View style={styles.rowCenter}>
            <TouchableOpacity onPress={() => setActiveCall('Video')} style={[styles.smallBtn, { backgroundColor: '#00E5D1', marginRight: 6 }]}>
              <Text style={{ color: '#071921', fontWeight: 'bold', fontSize: 12 }}>Video</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveCall('Voice')} style={[styles.smallBtn, { backgroundColor: theme.bg }]}>
              <Text style={{ color: theme.accent, fontWeight: 'bold', fontSize: 12 }}>Call</Text>
            </TouchableOpacity>
          </View>
        </View>
        <FlatList
          data={msgs}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setReplyingTo(item)}
              onLongPress={() => reactToMessage(item.id)}
              style={[
                styles.bubble,
                { backgroundColor: item.isMe ? theme.myBubble : theme.card, alignSelf: item.isMe ? 'flex-end' : 'flex-start' },
              ]}
            >
              {item.reply ? <View style={styles.replyBox}><Text style={{ color: theme.subText, fontSize: 11 }}>Replying: {item.reply}</Text></View> : null}
              {item.image ? <Image source={{ uri: item.image }} style={styles.chatImg} /> : null}
              <Text style={{ color: item.isMe ? theme.myBubbleText : theme.text }}>{item.text}</Text>
              <View style={styles.msgFooter}>
                <Text style={{ color: theme.subText, fontSize: 10 }}>{item.time} {item.isMe ? '✓✓' : ''}</Text>
                {item.reaction ? <Text style={{ marginLeft: 6 }}>{item.reaction}</Text> : null}
              </View>
            </TouchableOpacity>
          )}
        />
        {replyingTo ? (
          <View style={[styles.replyBar, { backgroundColor: theme.card }]}>
            <Text style={[styles.flex1, { color: theme.text }]} numberOfLines={1}>Reply to: {replyingTo.text}</Text>
            <TouchableOpacity onPress={() => setReplyingTo(null)}><Text style={{ color: '#EF4444' }}>X</Text></TouchableOpacity>
          </View>
        ) : null}

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.inputRow}>
          <TouchableOpacity style={[styles.smallBtn, { backgroundColor: theme.card }]} onPress={() => pickDemoPhoto('chat')}>
            <Text style={{ color: theme.accent }}>+Pic</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.smallBtn, { backgroundColor: theme.card }]} onPress={() => sendMessage(true)}>
            <Text style={{ color: theme.accent }}>Mic</Text>
          </TouchableOpacity>
          <TextInput style={[styles.chatInput, { backgroundColor: theme.card, color: theme.text }]} placeholder="Message..." placeholderTextColor={theme.subText} value={inputText} onChangeText={setInputText} />
          <TouchableOpacity style={styles.sendBtn} onPress={() => sendMessage(false)}>
            <Text style={styles.primaryBtnText}>Send</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
  const displayName = myName.trim() || 'User';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={styles.logo}>GraceChat</Text>
        <View style={styles.rowCenter}>
          <TouchableOpacity onPress={() => setDarkMode(!darkMode)} style={[styles.chip, { backgroundColor: theme.card, marginRight: 8 }]}>
            <Text style={{ color: theme.accent, fontSize: 12 }}>{darkMode ? 'Light' : 'Dark'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveTab('Profile')} style={[styles.chip, { backgroundColor: theme.card }]}>
            <Text style={{ color: theme.text, fontSize: 12 }}>{displayName} {isVerified ? '✓' : ''}</Text>
          </TouchableOpacity>
        </View>
      </View>
            {activeTab === 'Chats' ? (
        <View style={styles.flex1}>
          <View style={{ paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }}>
            {editingNote ? (
              <View style={[styles.rowCenter, { paddingHorizontal: 12, marginBottom: 8 }]}>
                <TextInput style={[styles.chatInput, { backgroundColor: theme.card, color: theme.text }]} placeholder="Share a 24h note..." placeholderTextColor={theme.subText} value={noteInput} onChangeText={setNoteInput} />
                <TouchableOpacity style={styles.sendBtn} onPress={() => { if (noteInput.trim()) setMyNote(noteInput.trim()); setNoteInput(''); setEditingNote(false); }}>
                  <Text style={styles.primaryBtnText}>Post</Text>
                </TouchableOpacity>
              </View>
            ) : null}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 12 }}>
              <TouchableOpacity onPress={() => setEditingNote(!editingNote)} style={{ alignItems: 'center', marginRight: 16 }}>
                <View style={{ backgroundColor: theme.card, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, marginBottom: 4 }}>
                  <Text style={{ color: theme.text, fontSize: 11 }} numberOfLines={1}>{myNote}</Text>
                </View>
                <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: '#00E5D1', justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{ color: '#071921', fontWeight: 'bold', fontSize: 18 }}>{displayName[0]}</Text>
                </View>
                <Text style={{ color: theme.subText, fontSize: 11, marginTop: 3 }}>Your Note</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
          <TextInput style={[styles.searchBox, { backgroundColor: theme.card, color: theme.text }]} placeholder="Search... (Hold any chat to Lock/Unlock)" placeholderTextColor={theme.subText} value={searchText} onChangeText={setSearchText} />
          <FlatList
            data={chatList.filter((c) => c.name.toLowerCase().includes(searchText.toLowerCase()))}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const isLocked = lockedChatIds.includes(item.id);
              const last = (chatHistory[item.id] || []).slice(-1)[0];
              return (
                <TouchableOpacity style={styles.chatRow} onPress={() => handleChatPress(item)} onLongPress={() => toggleChatLock(item.id)}>
                  <View style={[styles.avatar, { backgroundColor: item.color }]}><Text style={styles.avatarText}>{item.name[0]}</Text></View>
                  <View style={styles.flex1}>
                    <View style={styles.spaceBetween}>
                      <Text style={[styles.boldText, { color: theme.text }]}>{item.name} {isLocked ? '🔒' : ''}</Text>
                      <Text style={{ color: item.unread > 0 ? theme.accent : theme.subText, fontSize: 12 }}>{last ? last.time : item.time}</Text>
                    </View>
                    <View style={styles.spaceBetween}>
                      <Text style={[styles.flex1, { color: theme.subText }]} numberOfLines={1}>{isLocked ? 'Locked • Tap to enter PIN' : (last ? last.text : '')}</Text>
                      {item.unread > 0 && !isLocked ? <View style={styles.badge}><Text style={styles.badgeText}>{item.unread}</Text></View> : null}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      ) : null}
      {activeTab === 'Feed' ? (
        <View style={styles.flex1}>
          <View style={styles.postRow}>
            <TextInput style={[styles.chatInput, { backgroundColor: theme.card, color: theme.text }]} placeholder="What's on your mind?" placeholderTextColor={theme.subText} value={postText} onChangeText={setPostText} />
            <TouchableOpacity style={styles.sendBtn} onPress={addPost}><Text style={styles.primaryBtnText}>Post</Text></TouchableOpacity>
          </View>
          <FlatList
            data={feedPosts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.card, { backgroundColor: theme.card }]}>
                <View style={styles.spaceBetween}>
                  <Text style={[styles.boldText, { color: theme.text }]}>{item.author} {item.verified ? '✓' : ''}</Text>
                  <Text style={{ color: theme.subText, fontSize: 12 }}>{item.time}</Text>
                </View>
                <Text style={{ color: theme.text, marginVertical: 8 }}>{item.text}</Text>
                <View style={styles.spaceBetween}>
                  <TouchableOpacity onPress={() => togglePostLike(item.id)}>
                    <Text style={{ color: item.liked ? '#00E5D1' : theme.subText, fontWeight: 'bold' }}>{item.liked ? 'Liked' : 'Like'} ({item.likes})</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setActivePostId(activePostId === item.id ? null : item.id)}>
                    <Text style={{ color: theme.subText, fontWeight: 'bold' }}>Comment ({(item.commentsList || []).length})</Text>
                  </TouchableOpacity>
                </View>
                {activePostId === item.id ? (
                  <View style={{ marginTop: 8 }}>
                    {(item.commentsList || []).map((c) => (
                      <Text key={c.id} style={{ color: theme.text, fontSize: 12, marginBottom: 4 }}><Text style={{ color: '#00E5D1', fontWeight: 'bold' }}>{c.user}: </Text>{c.text}</Text>
                    ))}
                    <View style={styles.rowCenter}>
                      <TextInput style={[styles.chatInput, { backgroundColor: theme.bg, color: theme.text }]} placeholder="Write comment..." placeholderTextColor={theme.subText} value={commentInput} onChangeText={setCommentInput} />
                      <TouchableOpacity style={styles.sendBtn} onPress={() => addComment(item.id)}><Text style={styles.primaryBtnText}>Send</Text></TouchableOpacity>
                    </View>
                  </View>
                ) : null}
              </View>
            )}
          />
        </View>
      ) : null}
      {activeTab === 'Stories' ? (
        <View style={styles.flex1}>
          <View style={[styles.card, { backgroundColor: theme.card, marginTop: 10 }]}>
            <TextInput style={[styles.chatInput, { backgroundColor: theme.bg, color: theme.text, marginBottom: 8 }]} placeholder="Add 24h story (Photo or 30s Video)..." placeholderTextColor={theme.subText} value={storyText} onChangeText={setStoryText} />
            <View style={styles.spaceBetween}>
              <TouchableOpacity onPress={() => setStoryType(storyType === 'photo' ? 'video' : 'photo')} style={[styles.chip, { backgroundColor: theme.bg }]}>
                <Text style={{ color: '#00E5D1', fontWeight: 'bold', fontSize: 12 }}>Type: {storyType === 'photo' ? 'Photo' : '30s Video'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sendBtn} onPress={addStory}><Text style={styles.primaryBtnText}>Share Story</Text></TouchableOpacity>
            </View>
          </View>
          <FlatList
            data={stories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.card, { backgroundColor: theme.card }]}>
                <View style={styles.spaceBetween}>
                  <Text style={[styles.boldText, { color: theme.text }]}>{item.user}</Text>
                  <Text style={{ color: '#00E5D1', fontSize: 12 }}>👁 {item.views} • {item.mediaType === 'video' ? '30s Video' : 'Photo'}</Text>
                </View>
                <Text style={{ color: theme.text, marginTop: 6 }}>{item.text}</Text>
              </View>
            )}
          />
        </View>
      ) : null}
      {activeTab === 'Friends' ? (
        <ScrollView style={{ padding: 12 }}>
          <Text style={[styles.boldText, { color: '#00E5D1', marginBottom: 8 }]}>FRIEND REQUESTS ({incomingReqs.length})</Text>
          {incomingReqs.map((item) => (
            <View key={item.id} style={[styles.card, { backgroundColor: theme.card, marginHorizontal: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
              <View>
                <Text style={[styles.boldText, { color: theme.text }]}>{item.name}</Text>
                <Text style={{ color: theme.subText, fontSize: 12 }}>{item.mutual}</Text>
              </View>
              <View style={styles.rowCenter}>
                <TouchableOpacity onPress={() => acceptFriend(item.id, item.name)} style={[styles.chip, { backgroundColor: '#00E5D1' }]}><Text style={{ color: '#071921', fontWeight: 'bold', fontSize: 12 }}>Accept</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => setIncomingReqs(incomingReqs.filter((r) => r.id !== item.id))} style={[styles.chip, { backgroundColor: theme.bg }]}><Text style={{ color: theme.subText, fontSize: 12 }}>Delete</Text></TouchableOpacity>
              </View>
            </View>
          ))}
          <Text style={[styles.boldText, { color: '#00E5D1', marginTop: 12, marginBottom: 8 }]}>INSTAGRAM CLOSE FRIENDS ★</Text>
          {closeFriends.map((item) => (
            <View key={item.id} style={[styles.card, { backgroundColor: theme.card, marginHorizontal: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
              <Text style={[styles.boldText, { color: theme.text }]}>{item.name}</Text>
              <TouchableOpacity onPress={() => toggleCloseFriend(item.id)} style={[styles.chip, { backgroundColor: item.isClose ? '#00E5D1' : theme.bg }]}>
                <Text style={{ color: item.isClose ? '#071921' : theme.text, fontWeight: 'bold', fontSize: 12 }}>{item.isClose ? 'Close Friend ★' : 'Add'}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      ) : null}
      {activeTab === 'Profile' ? (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <View style={[styles.card, { backgroundColor: theme.card, marginHorizontal: 0, alignItems: 'center', paddingVertical: 20 }]}>
            <TouchableOpacity onPress={() => pickDemoPhoto('profile')} style={styles.bigAvatar}>
              {profilePic ? <Image source={{ uri: profilePic }} style={styles.bigAvatar} /> : <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#071921' }}>{displayName[0]}</Text>}
            </TouchableOpacity>
            <Text style={[styles.boldText, { color: theme.text, fontSize: 20 }]}>{displayName} {isVerified ? '✓' : ''}</Text>
            <Text style={{ color: theme.subText, marginBottom: 12 }}>{myPhone}</Text>
            <TextInput style={[styles.input, { backgroundColor: theme.bg, color: theme.text, width: '100%', marginBottom: 0 }]} value={myBio} onChangeText={setMyBio} />
          </View>

          <Text style={{ color: '#00E5D1', fontWeight: 'bold', fontSize: 13, marginTop: 14, marginBottom: 6 }}>SETTINGS & PRIVACY</Text>
          <View style={[styles.card, { backgroundColor: theme.card, marginHorizontal: 0 }]}>
            <TouchableOpacity onPress={cycleLastSeen} style={[styles.spaceBetween, { paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }]}>
              <Text style={{ color: theme.text }}>Last Seen & Online</Text>
              <Text style={{ color: '#00E5D1', fontWeight: 'bold' }}>{lastSeen}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setReadReceipts(!readReceipts)} style={[styles.spaceBetween, { paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }]}>
              <Text style={{ color: theme.text }}>Read Receipts</Text>
              <Text style={{ color: readReceipts ? '#00E5D1' : theme.subText, fontWeight: 'bold' }}>{readReceipts ? 'ON' : 'OFF'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setAppLock(!appLock)} style={[styles.spaceBetween, { paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }]}>
              <Text style={{ color: theme.text }}>App Lock (PIN: 1234)</Text>
              <Text style={{ color: appLock ? '#00E5D1' : theme.subText, fontWeight: 'bold' }}>{appLock ? 'Enabled' : 'Disabled'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setNotifications(!notifications)} style={[styles.spaceBetween, { paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }]}>
              <Text style={{ color: theme.text }}>Push Notifications</Text>
              <Text style={{ color: notifications ? '#00E5D1' : theme.subText, fontWeight: 'bold' }}>{notifications ? 'ON' : 'OFF'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsVerified(!isVerified)} style={{ paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }}>
              <Text style={{ color: '#00E5D1', fontWeight: 'bold' }}>Admin: Toggle Blue Tick</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={shareApp} style={{ paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: theme.border }}>
              <Text style={{ color: theme.text }}>Share GraceChat App</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStep('phone')} style={{ paddingVertical: 10 }}>
              <Text style={{ color: '#EF4444', fontWeight: 'bold' }}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : null}
      <View style={[styles.bottomNav, { borderTopColor: theme.border }]}>
        {['Chats', 'Feed', 'Stories', 'Friends', 'Profile'].map((t) => (
          <TouchableOpacity key={t} onPress={() => setActiveTab(t)} style={[styles.navPill, activeTab === t ? styles.activeNavPill : null]}>
            <Text style={{ color: activeTab === t ? '#FFF' : theme.subText, fontSize: 12, fontWeight: 'bold' }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loginBox: { flex: 1, justifyContent: 'center', padding: 24 },
  loginLogo: { fontSize: 34, fontWeight: 'bold', color: '#00E5D1', textAlign: 'center' },
  input: { padding: 14, borderRadius: 12, marginBottom: 12 },
  primaryBtn: { backgroundColor: '#00E5D1', padding: 15, borderRadius: 12, alignItems: 'center' },
  primaryBtnText: { color: '#071921', fontWeight: 'bold' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingTop: 36, paddingBottom: 14, borderBottomWidth: 1 },
  logo: { fontSize: 24, fontWeight: 'bold', color: '#00E5D1' },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, margin: 4 },
  searchBox: { margin: 12, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 22 },
  chatRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  boldText: { fontSize: 16, fontWeight: 'bold' },
  spaceBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { backgroundColor: '#00E5D1', borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  badgeText: { color: '#071921', fontSize: 11, fontWeight: 'bold' },
  chatHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingTop: 36, paddingBottom: 14 },
  backBtn: { color: '#00E5D1', fontWeight: 'bold', fontSize: 15 },
  bubble: { maxWidth: '78%', padding: 10, borderRadius: 14, marginBottom: 8 },
  replyBox: { borderLeftWidth: 3, borderLeftColor: '#00E5D1', paddingLeft: 6, marginBottom: 4 },
  chatImg: { width: 160, height: 160, borderRadius: 10, marginBottom: 4 },
  msgFooter: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4 },
  replyBar: { flexDirection: 'row', padding: 10, alignItems: 'center' },
  inputRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 8, paddingHorizontal: 8, paddingBottom: 55 },
  smallBtn: { paddingHorizontal: 10, height: 40, borderRadius: 20, justifyContent: 'center', marginRight: 6 },
  chatInput: { flex: 1, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  sendBtn: { backgroundColor: '#00E5D1', paddingHorizontal: 14, height: 40, borderRadius: 20, justifyContent: 'center', marginLeft: 6 },
  postRow: { flexDirection: 'row', padding: 12 },
  card: { marginHorizontal: 12, marginBottom: 10, padding: 14, borderRadius: 14 },
  bigAvatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#00E5D1', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 12, paddingBottom: 55, borderTopWidth: 1, backgroundColor: '#071921' },
  navPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  flex1: { flex: 1 },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  activeNavPill: { backgroundColor: '#006B76' },
});

      
