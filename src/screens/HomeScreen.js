
// import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Pressable,
//   StyleSheet,
//   FlatList,
//   ImageBackground,
//   Image,
//   Dimensions,
//   Animated,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';
// import AppshalaLogo from '../../assets/logo.svg';
// import { fetchVideos } from '../api/mockApiService';

// // ----- CONSTANTS -----
// const { width } = Dimensions.get('window');
// const COLORS = {
//   background: '#0a0e28',
//   sidebar: '#060920',
//   white: '#FFFFFF',
//   gray: '#a9a9a6',
//   darkCard: '#1a1f3a',
// };
// const SIDEBAR_WIDTH = 240;

// // ----- DATA -----
// const weeks = Array.from({ length: 36 }, (_, i) => ({
//   id: i + 1,
//   name: `Week ${i + 1}`,
// }));

// const getMockVideos = (weekId, dayId) =>
//   Array.from({ length: 7 }, (_, i) => ({
//     id: `${weekId}-${dayId}-${i + 1}`,
//     title: `Week ${weekId} - Day ${dayId} - Lesson ${i + 1}`,
//     thumbnail: `https://picsum.photos/200/300?random=${weekId}${dayId}${i}`,
//     duration: `${Math.floor(Math.random() * 20 + 35)}:${String(
//       Math.floor(Math.random() * 60)
//     ).padStart(2, '0')}`,
//     videoFile: 'dummy_session.mp4',
//   }));

// const menuItems = [
//   { id: 'home', icon: 'home-variant-outline', label: 'Home' },
//   { id: 'search', icon: 'magnify', label: 'Search' },
//   { id: 'ar', icon: 'scan-helper', label: 'View In AR' },
//   { id: 'attendance', icon: 'account-multiple-outline', label: 'Attendance' },
// ];

// // ----- COMPONENTS -----
// const MenuItem = React.memo(({ item, isFocused, onFocus, onPress }) => {
//   const iconName = isFocused ? item.icon.replace('-outline', '') : item.icon;

//   return (
//     <Pressable
//       onPress={() => onPress(item.id)}
//       onFocus={() => onFocus(item.id)} // Triggers when item is focused
//       android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
//       style={[styles.menuItem, isFocused && styles.menuItemFocused]}
//     >
//       <Icon
//         name={iconName}
//         size={28}
//         color={isFocused ? COLORS.background : COLORS.white}
//       />
//       <Text
//         style={[
//           styles.menuItemLabel,
//           { color: isFocused ? COLORS.background : COLORS.white },
//         ]}
//       >
//         {item.label}
//       </Text>
//     </Pressable>
//   );
// });

// const SessionBanner = React.memo(({ onStartPress, isFocused, onFocus, onBlur }) => (
//   <Pressable
//     onPress={onStartPress}
//     style={[
//       styles.sessionBanner,
//       isFocused && styles.sessionBannerFocused
//     ]}
//     onFocus={onFocus}
//     onBlur={onBlur}
//   >
//     <ImageBackground
//       source={require('../../assets/banner.png')}
//       style={styles.bannerImage}
//       imageStyle={{ borderRadius: 20 }}
//     >
//       <LinearGradient
//         colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.7)']}
//         style={styles.bannerOverlay}
//       >
//         <Text style={styles.bannerSubtitle}>Good Morning,</Text>
//         <Text style={styles.bannerTitle}>Let's Play Today's Session</Text>
//         <Text style={styles.bannerDetails}>12th October 2025 | 1 Hour 40 Minutes</Text>
//         <Text style={styles.bannerWeekDay}>Week 1, Day 3</Text>
//         <View style={styles.startButton}>
//           <Icon name="play" size={22} color={COLORS.background} />
//           <Text style={styles.startButtonText}>Start session</Text>
//         </View>
//       </LinearGradient>
//     </ImageBackground>
//   </Pressable>
// ));

// const VideoCard = React.memo(({ video, onPress, onFocus }) => (
//   <Pressable
//     style={styles.videoCard}
//     onPress={() => onPress(video)}
//     onFocus={onFocus} // Triggers when card is focused
//     android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
//   >
//     <Image source={{ uri: video.thumbnail }} style={styles.videoThumbnail} />
//     <View style={styles.videoDuration}>
//       <Text style={styles.durationText}>{video.duration}</Text>
//     </View>
//     <View style={styles.videoInfo}>
//       <Text style={styles.videoTitle} numberOfLines={2}>
//         {video.title}
//       </Text>
//     </View>
//   </Pressable>
// ));

// // ----- MAIN SCREEN -----
// const HomeScreen = ({ navigation }) => {
//   const [focusedItem, setFocusedItem] = useState('home');
//   const [selectedWeekId, setSelectedWeekId] = useState(6);
//   const [selectedDayId] = useState(1);
//   const [isBannerFocused, setIsBannerFocused] = useState(false);

//   // State and Animation for the dynamic sidebar
//   const [isSidebarVisible, setSidebarVisible] = useState(false);
//   const sidebarAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

//   useEffect(() => {
//     Animated.timing(sidebarAnim, {
//       toValue: isSidebarVisible ? 0 : -SIDEBAR_WIDTH,
//       duration: 300,
//       useNativeDriver: false, // Must be false for layout properties
//     }).start();
//   }, [isSidebarVisible]);

//   const videos = useMemo(
//     () => getMockVideos(selectedWeekId, selectedDayId),
//     [selectedWeekId, selectedDayId]
//   );

//   const handleVideoPress = useCallback(
//     (video) => {
//       if (!video?.videoFile) return;
//       navigation.navigate('Player', {
//         videoTitle: video.title,
//         videoFile: video.videoFile,
//       });
//     },
//     [navigation]
//   );

//   const renderWeekButton = useCallback(
//     ({ item }) => (
//       <Pressable
//         onPress={() => setSelectedWeekId(item.id)}
//         onFocus={() => setSidebarVisible(false)} // Hide sidebar
//         style={[
//           styles.weekBtn,
//           selectedWeekId === item.id && styles.weekBtnSelected,
//         ]}
//         android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
//       >
//         {selectedWeekId === item.id && (
//           <Icon
//             name="check"
//             size={18}
//             color={COLORS.background}
//             style={{ marginRight: 8 }}
//           />
//         )}
//         <Text
//           style={[
//             styles.weekBtnText,
//             selectedWeekId === item.id && styles.weekBtnTextSelected,
//           ]}
//         >
//           {item.name}
//         </Text>
//       </Pressable>
//     ),
//     [selectedWeekId]
//   );

//   const renderVideoCard = useCallback(
//     ({ item }) => (
//       <VideoCard 
//         video={item} 
//         onPress={handleVideoPress} 
//         onFocus={() => setSidebarVisible(false)} // Hide sidebar
//       />
//     ),
//     [handleVideoPress]
//   );

//   return (
//     <View style={styles.container}>
//       {/* Animated Sidebar */}
//       <Animated.View style={[styles.sidebar, { transform: [{ translateX: sidebarAnim }] }]}>
//         <View style={styles.logoContainer}>
//           <AppshalaLogo width={50} height={50} />
//           <Text style={styles.logoText}>Appshala</Text>
//         </View>

//         {menuItems.map((item) => (
//           <MenuItem
//             key={item.id}
//             item={item}
//             isFocused={focusedItem === item.id}
//             onFocus={(id) => {
//               setFocusedItem(id);
//               setSidebarVisible(true); // Show sidebar
//             }}
//             onPress={(id) => setFocusedItem(id)}
//           />
//         ))}
//       </Animated.View>

//       {/* Main Content */}
//       <View style={styles.mainContent}>
//         <SessionBanner 
//           onStartPress={() => handleVideoPress(videos[0])} 
//           isFocused={isBannerFocused}
//           onFocus={() => {
//             setIsBannerFocused(true);
//             setSidebarVisible(false); // Hide sidebar
//           }}
//           onBlur={() => setIsBannerFocused(false)}
//         />

//         <View style={{ marginTop: 30 }}>
//           <FlatList
//             horizontal
//             data={weeks}
//             renderItem={renderWeekButton}
//             keyExtractor={(item) => item.id.toString()}
//             showsHorizontalScrollIndicator={false}
//           />
//         </View>

//         <View style={styles.daySection}>
//           <Text style={styles.daySectionTitle}>
//             Day {selectedDayId} | 14th October’25 | Week {selectedWeekId}
//           </Text>

//           <FlatList
//             horizontal
//             data={videos}
//             renderItem={renderVideoCard}
//             keyExtractor={(item) => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={{ paddingVertical: 20 }}
//           />
//         </View>
//       </View>
//     </View>
//   );
// };

// // ----- STYLES -----
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//     // Note: flexDirection 'row' is removed to allow absolute positioning of the sidebar
//   },
//   sidebar: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     bottom: 0,
//     width: SIDEBAR_WIDTH,
//     paddingTop: 40,
//     paddingHorizontal: 20,
//     backgroundColor: COLORS.sidebar,
//     borderRightWidth: 2,
//     borderRightColor: 'rgba(255, 255, 255, 0.1)',
//     zIndex: 10, // Ensure sidebar is on top
//   },
//   logoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 60,
//     paddingLeft: 10,
//   },
//   logoText: {
//     color: COLORS.white,
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginLeft: 15,
//   },
//   menuItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     height: 55,
//     paddingHorizontal: 20,
//     marginBottom: 10,
//     borderRadius: 10,
//   },
//   menuItemFocused: {
//     backgroundColor: COLORS.white,
//   },
//   menuItemLabel: {
//     fontSize: 18,
//     marginLeft: 16,
//     fontWeight: '600',
//   },
//   mainContent: {
//     flex: 1,
//     paddingTop: 50,
//     paddingHorizontal: 50,
//   },
//   sessionBanner: {
//     height: 350,
//     borderRadius: 20,
//     borderWidth: 4,
//     borderColor: 'transparent',
//   },
//   sessionBannerFocused: {
//     borderColor: '#FFFFFF',
//     borderWidth: 6,
//     transform: [{ scale: 1.02 }],
//   },
//   bannerImage: {
//     flex: 1,
//     borderRadius: 20,
//   },
//   bannerOverlay: {
//     flex: 1,
//     padding: 30,
//     justifyContent: 'center',
//     borderRadius: 20,
//   },
//   bannerSubtitle: { color: '#e0e0e0', fontSize: 18 },
//   bannerTitle: {
//     color: COLORS.white,
//     fontSize: 38,
//     fontWeight: 'bold',
//     marginVertical: 8,
//   },
//   bannerDetails: { color: '#c0c0c0', fontSize: 16 },
//   bannerWeekDay: { color: '#c0c0c0', fontSize: 16, marginTop: 5 },
//   startButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.white,
//     borderRadius: 30,
//     paddingVertical: 12,
//     paddingHorizontal: 25,
//     alignSelf: 'flex-start',
//     marginTop: 20,
//   },
//   startButtonText: {
//     color: COLORS.background,
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginLeft: 10,
//   },
//   weekBtn: {
//     marginRight: 15,
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 25,
//     backgroundColor: COLORS.darkCard,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   weekBtnSelected: { backgroundColor: COLORS.white },
//   weekBtnText: { color: COLORS.gray, fontSize: 18, fontWeight: '600' },
//   weekBtnTextSelected: { color: COLORS.background },
//   daySection: { marginTop: 40 },
//   daySectionTitle: {
//     color: COLORS.white,
//     fontSize: 22,
//     fontWeight: '600',
//     marginBottom: 10,
//   },
//   videoCard: {
//     width: width * 0.25,
//     marginRight: 20,
//     borderRadius: 12,
//     overflow: 'hidden',
//     backgroundColor: COLORS.darkCard,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 280,
//     backgroundColor: '#2a2f5a',
//   },
//   videoDuration: {
//     position: 'absolute',
//     bottom: 65,
//     right: 8,
//     backgroundColor: 'rgba(0, 0, 0, 0.8)',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 4,
//   },
//   durationText: {
//     color: COLORS.white,
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   videoInfo: { padding: 12 },
//   videoTitle: {
//     color: COLORS.white,
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// export default HomeScreen;




// import React, { useState, useCallback, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Pressable,
//   StyleSheet,
//   FlatList,
//   ImageBackground,
//   Image,
//   Dimensions,
//   Animated,
//   ActivityIndicator,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';

// // --- Local Imports ---
// import AppshalaLogo from '../../assets/logo.svg';
// import DaySelector from '../components/DaySelector';
// import { fetchVideos } from '../api/mockApiService';

// // ----- CONSTANTS -----
// const { width } = Dimensions.get('window');
// const COLORS = {
//   background: '#0a0e28',
//   sidebar: '#060920',
//   white: '#FFFFFF',
//   gray: '#a9a9a6',
//   darkCard: '#1a1f3a',
// };
// const SIDEBAR_WIDTH = 240;

// // ----- STATIC DATA -----
// const weeks = Array.from({ length: 36 }, (_, i) => ({ id: i + 1, name: `Week ${i + 1}` }));
// const menuItems = [
//   { id: 'home', icon: 'home-variant-outline', label: 'Home' },
//   { id: 'search', icon: 'magnify', label: 'Search' },
//   { id: 'ar', icon: 'scan-helper', label: 'View In AR' },
//   { id: 'attendance', icon: 'account-multiple-outline', label: 'Attendance' },
// ];

// // ----- REUSABLE COMPONENTS -----

// const MenuItem = React.memo(({ item, isFocused, onFocus, onPress }) => {
//   const iconName = isFocused ? item.icon.replace('-outline', '') : item.icon;
//   return (
//     <Pressable
//       onPress={() => onPress(item.id)}
//       onFocus={() => onFocus(item.id)}
//       android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
//       style={[styles.menuItem, isFocused && styles.menuItemFocused]}
//     >
//       <Icon name={iconName} size={28} color={isFocused ? COLORS.background : COLORS.white} />
//       <Text style={[styles.menuItemLabel, { color: isFocused ? COLORS.background : COLORS.white }]}>
//         {item.label}
//       </Text>
//     </Pressable>
//   );
// });

// const SessionBanner = React.memo(({ onStartPress, isFocused, onFocus, onBlur }) => (
//   <Pressable style={[styles.sessionBanner, isFocused && styles.sessionBannerFocused]} onPress={onStartPress} onFocus={onFocus} onBlur={onBlur}>
//     <ImageBackground source={require('../../assets/banner.png')} style={styles.bannerImage} imageStyle={{ borderRadius: 20 }}>
//       <LinearGradient colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.7)']} style={styles.bannerOverlay}>
//         <Text style={styles.bannerSubtitle}>Good Morning,</Text>
//         <Text style={styles.bannerTitle}>Let's Play Today's Session</Text>
//         <Text style={styles.bannerDetails}>24th October 2025 | 1 Hour 40 Minutes</Text>
//         <Text style={styles.bannerWeekDay}>Week 1, Day 3</Text>
//         <View style={styles.startButton}>
//           <Icon name="play" size={22} color={COLORS.background} />
//           <Text style={styles.startButtonText}>Start session</Text>
//         </View>
//       </LinearGradient>
//     </ImageBackground>
//   </Pressable>
// ));

// const VideoCard = React.memo(({ video, onPress, onFocus }) => {
//   const imageSource = typeof video.thumbnailUrl === 'string'
//     ? { uri: video.thumbnailUrl }
//     : video.thumbnailUrl;

//   return (
//     <Pressable style={styles.videoCard} onPress={() => onPress(video)} onFocus={onFocus} android_ripple={{ color: 'rgba(255,255,255,0.1)' }}>
//       <Image source={imageSource} style={styles.videoThumbnail} />
//       <View style={styles.videoDuration}>
//         <Text style={styles.durationText}>{video.duration}</Text>
//       </View>
//       <View style={styles.videoInfo}>
//         <Text style={styles.videoTitle} numberOfLines={2}>{video.title}</Text>
//       </View>
//     </Pressable>
//   );
// });

// // ----- MAIN SCREEN -----
// const HomeScreen = ({ navigation }) => {
//   const [focusedItem, setFocusedItem] = useState('home');
//   const [selectedWeekId, setSelectedWeekId] = useState(1);
//   const [selectedDayId, setSelectedDayId] = useState(1);
//   const [isBannerFocused, setIsBannerFocused] = useState(false);
//   const [isSidebarVisible, setSidebarVisible] = useState(false);
//   const sidebarAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
//   const [videos, setVideos] = useState([]);
//   const [page, setPage] = useState(1);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   useEffect(() => {
//     Animated.timing(sidebarAnim, { toValue: isSidebarVisible ? 0 : -SIDEBAR_WIDTH, duration: 300, useNativeDriver: false }).start();
//   }, [isSidebarVisible]);

//   const loadVideos = useCallback(async (isNewQuery = false) => {
//     if (isLoading || (!hasMore && !isNewQuery)) return;
//     setIsLoading(true);
//     const currentPage = isNewQuery ? 1 : page;
//     const response = await fetchVideos(selectedWeekId, selectedDayId, currentPage);

//     if (response.data.videos && response.data.videos.length > 0) {
//       setVideos(prev => (isNewQuery ? response.data.videos : [...prev, ...response.data.videos]));
//       setPage(currentPage + 1);
//       setHasMore(true);
//     } else {
//       if (isNewQuery) setVideos([]);
//       setHasMore(false);
//     }
//     setIsLoading(false);
//   }, [isLoading, hasMore, page, selectedWeekId, selectedDayId]);

//   useEffect(() => {
//     loadVideos(true);
//   }, [selectedWeekId, selectedDayId]);

//   const handleVideoPress = useCallback((video) => {
//     if (!video?.videoUrl) return;
//     navigation.navigate('Player', { videoTitle: video.title, videoUrl: video.videoUrl });
//   }, [navigation]);

//   const handleWeekSelect = (weekId) => {
//     setSelectedWeekId(weekId);
//     setSelectedDayId(1);
//     setPage(1);
//     setHasMore(true);
//   };

//   const handleDaySelect = (dayId) => {
//     setSelectedDayId(dayId);
//     setPage(1);
//     setHasMore(true);
//   };

//   const renderWeekButton = useCallback(({ item }) => (
//     <Pressable onPress={() => handleWeekSelect(item.id)} onFocus={() => setSidebarVisible(false)} style={[styles.weekBtn, selectedWeekId === item.id && styles.weekBtnSelected]} android_ripple={{ color: 'rgba(255,255,255,0.1)' }}>
//       {selectedWeekId === item.id && <Icon name="check" size={18} color={COLORS.background} style={{ marginRight: 8 }} />}
//       <Text style={[styles.weekBtnText, selectedWeekId === item.id && styles.weekBtnTextSelected]}>{item.name}</Text>
//     </Pressable>
//   ), [selectedWeekId]);

//   const renderVideoCard = useCallback(({ item }) => (
//     <VideoCard video={item} onPress={handleVideoPress} onFocus={() => setSidebarVisible(false)} />
//   ), [handleVideoPress]);

//   return (
//     <View style={styles.container}>
//       <Animated.View style={[styles.sidebar, { transform: [{ translateX: sidebarAnim }] }]}>
//         <View style={styles.logoContainer}>
//           <AppshalaLogo width={50} height={50} />
//           <Text style={styles.logoText}>Appshala</Text>
//         </View>
//         {menuItems.map((item) => (
//           <MenuItem key={item.id} item={item} isFocused={focusedItem === item.id} onFocus={(id) => { setFocusedItem(id); setSidebarVisible(true); }} onPress={(id) => setFocusedItem(id)} />
//         ))}
//       </Animated.View>

//       <View style={styles.mainContent}>
//         <SessionBanner onStartPress={() => handleVideoPress(videos[0])} isFocused={isBannerFocused} onFocus={() => { setIsBannerFocused(true); setSidebarVisible(false); }} onBlur={() => setIsBannerFocused(false)} />

//         <View style={{ marginTop: 30 }}>
//           <FlatList horizontal data={weeks} renderItem={renderWeekButton} keyExtractor={(item) => item.id.toString()} showsHorizontalScrollIndicator={false} />
//         </View>

//         <DaySelector selectedDayId={selectedDayId} onSelectDay={handleDaySelect} />

//         <View style={styles.daySection}>
//           <Text style={styles.daySectionTitle}>Week {selectedWeekId} - Day {selectedDayId}</Text>
//           {isLoading && videos.length === 0 ? (
//             <ActivityIndicator size="large" color="#FFFFFF" style={{ marginTop: 50, height: 280 }} />
//           ) : (
//             <FlatList
//               horizontal
//               data={videos}
//               renderItem={renderVideoCard}
//               // keyExtractor={(item) => item.id}
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={{ paddingVertical: 20 }}
//               onEndReached={() => loadVideos(false)}
//               onEndReachedThreshold={0.5}
//               ListFooterComponent={isLoading ? <ActivityIndicator size="small" color="#FFFFFF" style={{ marginHorizontal: 20 }} /> : null}
//               ListEmptyComponent={<Text style={styles.emptyText}>No videos available for this day.</Text>}
//               keyExtractor={(item, index) => `${item.id}-${index}`} 
//             />
//           )}
//         </View>
//       </View>
//     </View>
//   );
// };

// // ----- STYLES -----
// const styles = StyleSheet.create({
//   // --- Main Layout ---
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   mainContent: {
//     flex: 1,
//     paddingTop: 50,
//     paddingHorizontal: 50,
//   },

//   // --- Sidebar ---
//   sidebar: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     bottom: 0,
//     width: SIDEBAR_WIDTH,
//     paddingTop: 40,
//     paddingHorizontal: 20,
//     backgroundColor: COLORS.sidebar,
//     borderRightWidth: 2,
//     borderRightColor: 'rgba(255, 255, 255, 0.1)',
//     zIndex: 10,
//   },
//   logoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 60,
//     paddingLeft: 10,
//   },
//   logoText: {
//     color: COLORS.white,
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginLeft: 15,
//   },
//   menuItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     height: 55,
//     paddingHorizontal: 20,
//     marginBottom: 10,
//     borderRadius: 10,
//   },
//   menuItemFocused: {
//     backgroundColor: COLORS.white,
//   },
//   menuItemLabel: {
//     fontSize: 18,
//     marginLeft: 16,
//     fontWeight: '600',
//   },

//   // --- Session Banner ---
//   sessionBanner: {
//     height: 350,
//     borderRadius: 20,
//     borderWidth: 4,
//     borderColor: 'transparent',
//   },
//   sessionBannerFocused: {
//     borderColor: '#FFFFFF',
//     borderWidth: 6,
//     transform: [{ scale: 1.02 }],
//   },
//   bannerImage: {
//     flex: 1,
//     borderRadius: 20,
//   },
//   bannerOverlay: {
//     flex: 1,
//     padding: 30,
//     justifyContent: 'center',
//     borderRadius: 20,
//   },
//   bannerSubtitle: {
//     color: '#e0e0e0',
//     fontSize: 18,
//   },
//   bannerTitle: {
//     color: COLORS.white,
//     fontSize: 38,
//     fontWeight: 'bold',
//     marginVertical: 8,
//   },
//   bannerDetails: {
//     color: '#c0c0c0',
//     fontSize: 16,
//   },
//   bannerWeekDay: {
//     color: '#c0c0c0',
//     fontSize: 16,
//     marginTop: 5,
//   },
//   startButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.white,
//     borderRadius: 30,
//     paddingVertical: 12,
//     paddingHorizontal: 25,
//     alignSelf: 'flex-start',
//     marginTop: 20,
//   },
//   startButtonText: {
//     color: COLORS.background,
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginLeft: 10,
//   },

//   // --- Week Selector ---
//   weekBtn: {
//     marginRight: 15,
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 25,
//     backgroundColor: COLORS.darkCard,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   weekBtnSelected: {
//     backgroundColor: COLORS.white,
//   },
//   weekBtnText: {
//     color: COLORS.gray,
//     fontSize: 18,
//     fontWeight: '600',
//   },
//   weekBtnTextSelected: {
//     color: COLORS.background,
//   },

//   // --- Day Section & Video Cards ---
//   daySection: {
//     marginTop: 20,
//     height: 350,
//   },
//   daySectionTitle: {
//     color: COLORS.white,
//     fontSize: 22,
//     fontWeight: '600',
//     marginBottom: 10,
//   },
//   videoCard: {
//     width: width * 0.25,
//     marginRight: 20,
//     borderRadius: 12,
//     overflow: 'hidden',
//     backgroundColor: COLORS.darkCard,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 280,
//     backgroundColor: '#2a2f5a',
//   },
//   videoDuration: {
//     position: 'absolute',
//     bottom: 65,
//     right: 8,
//     backgroundColor: 'rgba(0, 0, 0, 0.8)',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 4,
//   },
//   durationText: {
//     color: COLORS.white,
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   videoInfo: {
//     padding: 12,
//   },
//   videoTitle: {
//     color: COLORS.white,
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   emptyText: {
//     color: COLORS.gray,
//     fontSize: 16,
//     textAlign: 'center',
//     width: width - 100,
//     marginTop: 50,
//     height: 280,
//   },
// });

// export default HomeScreen;


import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  ImageBackground,
  Image,
  Dimensions,
  Animated,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

// --- Local Imports ---
import AppshalaLogo from '../../assets/logo.svg';
import DaySelector from '../components/DaySelector';
import { fetchVideos } from '../api/mockApiService';

// ----- CONSTANTS -----
const { width } = Dimensions.get('window');
const COLORS = {
  background: '#0a0e28',
  sidebar: '#060920',
  white: '#FFFFFF',
  gray: '#a9a9a6',
  darkCard: '#1a1f3a',
};
const SIDEBAR_WIDTH = 240;

// ----- STATIC DATA -----
const weeks = Array.from({ length: 36 }, (_, i) => ({ id: i + 1, name: `Week ${i + 1}` }));
const menuItems = [
  { id: 'home', icon: 'home-variant-outline', label: 'Home' },
  { id: 'search', icon: 'magnify', label: 'Search' },
  { id: 'ar', icon: 'scan-helper', label: 'View In AR' },
  { id: 'attendance', icon: 'account-multiple-outline', label: 'Attendance' },
];

// ----- REUSABLE COMPONENTS -----

const MenuItem = React.memo(({ item, isFocused, onFocus, onPress }) => {
  const iconName = isFocused ? item.icon.replace('-outline', '') : item.icon;
  return (
    <Pressable
      onPress={() => onPress(item.id)}
      onFocus={() => onFocus(item.id)}
      android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
      style={[styles.menuItem, isFocused && styles.menuItemFocused]}
    >
      <Icon name={iconName} size={28} color={isFocused ? COLORS.background : COLORS.white} />
      <Text style={[styles.menuItemLabel, { color: isFocused ? COLORS.background : COLORS.white }]}>
        {item.label}
      </Text>
    </Pressable>
  );
});

const SessionBanner = React.memo(({ onStartPress, isFocused, onFocus, onBlur }) => (
  <Pressable
    style={[styles.sessionBanner, isFocused && styles.sessionBannerFocused]}
    onPress={onStartPress}
    onFocus={onFocus}
    onBlur={onBlur}
  >
    <ImageBackground
      source={require('../../assets/banner.png')}
      style={styles.bannerImage}
      imageStyle={{ borderRadius: 20 }}
    >
      <LinearGradient
        colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.7)']}
        style={styles.bannerOverlay}
      >
        <Text style={styles.bannerSubtitle}>Good Morning,</Text>
        <Text style={styles.bannerTitle}>Let's Play Today's Session</Text>
        <Text style={styles.bannerDetails}>24th October 2025 | 1 Hour 40 Minutes</Text>
        <Text style={styles.bannerWeekDay}>Week 1, Day 3</Text>
        <View style={styles.startButton}>
          <Icon name="play" size={22} color={COLORS.background} />
          <Text style={styles.startButtonText}>Start session</Text>
        </View>
      </LinearGradient>
    </ImageBackground>
  </Pressable>
));

const VideoCard = React.memo(({ video, onPress, onFocus }) => {
  const imageSource = typeof video.thumbnailUrl === 'number'
    ? video.thumbnailUrl
    : { uri: video.thumbnailUrl };

  return (
    <Pressable
      style={styles.videoCard}
      onPress={() => onPress(video)}
      onFocus={onFocus}
      android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
    >
      <Image
        source={imageSource}
        style={styles.videoThumbnail}
        resizeMode="cover"
      />
      <View style={styles.videoDuration}>
        <Text style={styles.durationText}>{video.duration}</Text>
      </View>
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle} numberOfLines={2}>{video.title}</Text>
      </View>
    </Pressable>
  );
});

// ----- MAIN SCREEN -----
const HomeScreen = ({ navigation }) => {
  const [focusedItem, setFocusedItem] = useState('home');
  const [selectedWeekId, setSelectedWeekId] = useState(1);
  const [selectedDayId, setSelectedDayId] = useState(1);
  const [isBannerFocused, setIsBannerFocused] = useState(false);
  const [isSidebarVisible, setSidebarVisible] = useState(false);
  const sidebarAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [bannerVideo, setBannerVideo] = useState(null);

  useEffect(() => {
    Animated.timing(sidebarAnim, {
      toValue: isSidebarVisible ? 0 : -SIDEBAR_WIDTH,
      duration: 300,
      useNativeDriver: false
    }).start();
  }, [isSidebarVisible]);

  useEffect(() => {
    const getBannerVideo = async () => {
      try {
        const response = await fetchVideos(1, 1);
        if (response.data.videos && response.data.videos.length > 0) {
          setBannerVideo(response.data.videos[0]);
        }
      } catch (error) {
        console.error("Failed to fetch banner video:", error);
      }
    };
    getBannerVideo();
  }, []);

  const loadVideos = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetchVideos(selectedWeekId, selectedDayId);
      setVideos(response.data.videos || []);
    } catch (error) {
      console.error("Failed to fetch videos:", error);
      setVideos([]);
    }
    setIsLoading(false);
  }, [selectedWeekId, selectedDayId]);

  useEffect(() => {
    loadVideos();
  }, [loadVideos]);

  const handleVideoPress = useCallback((video) => {
    if (!video?.videoUrl) {
      console.warn("Video press failed: videoUrl is missing.");
      return;
    }
    const videoIndex = videos.findIndex(v => v.id === video.id);

    navigation.navigate('Player', {
      videoTitle: video.title,
      videoUrl: video.videoUrl,
      videoList: videos, // Pass the full list
      currentIndex: videoIndex, // Pass current position
      weekId: selectedWeekId,
      dayId: selectedDayId,
    });
  }, [navigation, videos, selectedWeekId, selectedDayId]);

  const handleWeekSelect = (weekId) => {
    setSelectedWeekId(weekId);
    setSelectedDayId(1);
  };

  const renderWeekButton = useCallback(({ item }) => (
    <Pressable
      onPress={() => handleWeekSelect(item.id)}
      onFocus={() => setSidebarVisible(false)}
      style={[styles.weekBtn, selectedWeekId === item.id && styles.weekBtnSelected]}
      android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
    >
      {selectedWeekId === item.id && (
        <Icon name="check" size={18} color={COLORS.background} style={{ marginRight: 8 }} />
      )}
      <Text style={[styles.weekBtnText, selectedWeekId === item.id && styles.weekBtnTextSelected]}>
        {item.name}
      </Text>
    </Pressable>
  ), [selectedWeekId]);

  const renderVideoCard = useCallback(({ item }) => (
    <VideoCard
      video={item}
      onPress={handleVideoPress}
      onFocus={() => setSidebarVisible(false)}
    />
  ), [handleVideoPress]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.sidebar, { transform: [{ translateX: sidebarAnim }] }]}>
        <View style={styles.logoContainer}>
          <AppshalaLogo width={50} height={50} />
          <Text style={styles.logoText}>Appshala</Text>
        </View>
        {menuItems.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            isFocused={focusedItem === item.id}
            onFocus={(id) => {
              setFocusedItem(id);
              setSidebarVisible(true);
            }}
            onPress={(id) => setFocusedItem(id)}
          />
        ))}
      </Animated.View>

      <ScrollView style={styles.mainContent} contentContainerStyle={{ paddingBottom: 50 }}>
        <SessionBanner
          onStartPress={() => bannerVideo && handleVideoPress(bannerVideo)}
          isFocused={isBannerFocused}
          onFocus={() => {
            setIsBannerFocused(true);
            setSidebarVisible(false);
          }}
          onBlur={() => setIsBannerFocused(false)}
        />

        <View style={{ marginTop: 30 }}>
          <FlatList
            horizontal
            data={weeks}
            renderItem={renderWeekButton}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <DaySelector
          selectedDayId={selectedDayId}
          onSelectDay={setSelectedDayId}
          onFocus={() => setSidebarVisible(false)}
        />

        <View style={styles.daySection}>
          <Text style={styles.daySectionTitle}>
            Week {selectedWeekId} - Day {selectedDayId}
          </Text>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FFFFFF" />
            </View>
          ) : videos.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No videos available for this day.</Text>
            </View>
          ) : (
            <FlatList
              horizontal
              data={videos}
              renderItem={renderVideoCard}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingVertical: 20 }}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

// ----- STYLES -----
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  mainContent: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 50
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: SIDEBAR_WIDTH,
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: COLORS.sidebar,
    borderRightWidth: 2,
    borderRightColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: 10
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 60,
    paddingLeft: 10
  },
  logoText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 15
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 55,
    paddingHorizontal: 20,
    marginBottom: 10,
    borderRadius: 10
  },
  menuItemFocused: {
    backgroundColor: COLORS.white
  },
  menuItemLabel: {
    fontSize: 18,
    marginLeft: 16,
    fontWeight: '600'
  },
  sessionBanner: {
    height: 350,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: 'transparent'
  },
  sessionBannerFocused: {
    borderColor: '#FFFFFF',
    borderWidth: 6,
    transform: [{ scale: 1.02 }]
  },
  bannerImage: {
    flex: 1,
    borderRadius: 20
  },
  bannerOverlay: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    borderRadius: 20
  },
  bannerSubtitle: {
    color: '#e0e0e0',
    fontSize: 18
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 38,
    fontWeight: 'bold',
    marginVertical: 8
  },
  bannerDetails: {
    color: '#c0c0c0',
    fontSize: 16
  },
  bannerWeekDay: {
    color: '#c0c0c0',
    fontSize: 16,
    marginTop: 5
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 25,
    alignSelf: 'flex-start',
    marginTop: 20
  },
  startButtonText: {
    color: COLORS.background,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10
  },
  weekBtn: {
    marginRight: 15,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    backgroundColor: COLORS.darkCard,
    flexDirection: 'row',
    alignItems: 'center'
  },
  weekBtnSelected: {
    backgroundColor: COLORS.white
  },
  weekBtnText: {
    color: COLORS.gray,
    fontSize: 18,
    fontWeight: '600'
  },
  weekBtnTextSelected: {
    color: COLORS.background
  },
  daySection: {
    marginTop: 20,
    minHeight: 400,
  },
  daySectionTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10
  },
  videoCard: {
    width: width * 0.22,
    marginRight: 20,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.darkCard,
  },
  videoThumbnail: {
    width: '100%',
    height: 280,
    backgroundColor: '#2a2f5a'
  },
  videoDuration: {
    position: 'absolute',
    bottom: 65,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4
  },
  durationText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600'
  },
  videoInfo: {
    padding: 12,
    height: 65
  },
  videoTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600'
  },
  loadingContainer: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.gray,
    fontSize: 18,
    fontWeight: '600',
  },
});

export default HomeScreen;
