

// import React, { useRef, useState, useEffect } from 'react';
// import {
//   View,
//   StyleSheet,
//   Pressable,
//   Text,
//   ActivityIndicator,
//   BackHandler,
//   FlatList,
//   Image,
//   Switch,
//   Animated,
// } from 'react-native';
// import Video from 'react-native-video';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import Slider from '@react-native-community/slider';
// import { jaaduiPitaraItems } from '../api/mockJaaduiPitara';
// import JaaduiPitaraModal from '../components/JaaduiPitaraModal';



// const formatTime = (seconds) => {
//   const mins = Math.floor(seconds / 60);
//   const secs = Math.floor(seconds % 60);
//   return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
// };

// const PlayerScreen = ({ route, navigation }) => {
//   const videoRef = useRef(null);
//   const hideTimerRef = useRef(null);
//   const playlistAnim = useRef(new Animated.Value(400)).current; // Start off-screen

//   const {
//     videoUrl,
//     videoTitle = "Video",
//     videoList = [],
//     currentIndex = 0,
//     weekId = 1,
//     dayId = 1
//   } = route.params || {};

//   const [status, setStatus] = useState({
//     isPaused: false,
//     isMuted: false,
//     isBuffering: true,
//     duration: 0,
//     currentTime: 0,
//   });
//   const [showControls, setShowControls] = useState(true);
//   const [autoPlay, setAutoPlay] = useState(true);
//   const [currentVideoIndex, setCurrentVideoIndex] = useState(currentIndex);
//   const [focusedButton, setFocusedButton] = useState(null);
//   const [showPlaylist, setShowPlaylist] = useState(false);
//   const [showJaaduiPitara, setShowJaaduiPitara] = useState(false);


//   const hasNextVideo = currentVideoIndex < videoList.length - 1;

//   // Get Jaadui Pitara items for current lesson
//   const currentLessonKey = `${weekId}_${dayId}_${currentVideoIndex + 1}`;
//   const pitaraItems = jaaduiPitaraItems[currentLessonKey] || [];


//   // Animate playlist slide up/down
//   useEffect(() => {
//     Animated.spring(playlistAnim, {
//       toValue: showPlaylist ? 0 : 400,
//       useNativeDriver: true,
//       friction: 8,
//     }).start();
//   }, [showPlaylist]);

//   useEffect(() => {
//     const backAction = () => {
//       if (showPlaylist) {
//         setShowPlaylist(false);
//         return true;
//       }
//       navigation.goBack();
//       return true;
//     };
//     const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
//     return () => backHandler.remove();
//   }, [navigation, showPlaylist]);

//   const startHideTimer = () => {
//     if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
//     if (!status.isPaused) {
//       hideTimerRef.current = setTimeout(() => {
//         setShowControls(false);
//         setShowPlaylist(false); // Also hide playlist
//       }, 5000);
//     }
//   };

//   const showControlsAndResetTimer = () => {
//     setShowControls(true);
//     startHideTimer();
//   };

//   useEffect(() => {
//     if (status.isPaused) {
//       if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
//       setShowControls(true);
//     } else {
//       startHideTimer();
//     }
//   }, [status.isPaused]);

//   const handlePlayPause = () => {
//     setStatus(prev => ({ ...prev, isPaused: !prev.isPaused }));
//   };

//   const handleMuteToggle = () => {
//     setStatus(prev => ({ ...prev, isMuted: !prev.isMuted }));
//     showControlsAndResetTimer();
//   };

//   const handleVideoEnd = () => {
//     if (autoPlay && hasNextVideo) {
//       playNextVideo();
//     } else {
//       navigation.goBack();
//     }
//   };

//   const playNextVideo = () => {
//     if (hasNextVideo) {
//       const nextIndex = currentVideoIndex + 1;
//       const nextVid = videoList[nextIndex];

//       navigation.replace('Player', {
//         videoUrl: nextVid.videoUrl,
//         videoTitle: nextVid.title,
//         videoList: videoList,
//         currentIndex: nextIndex,
//         weekId: weekId,
//         dayId: dayId,
//       });
//     }
//   };

//   const playVideoFromList = (video, index) => {
//     setShowPlaylist(false);
//     navigation.replace('Player', {
//       videoUrl: video.videoUrl,
//       videoTitle: video.title,
//       videoList: videoList,
//       currentIndex: index,
//       weekId: weekId,
//       dayId: dayId,
//     });
//   };

//   const togglePlaylist = () => {
//     setShowPlaylist(prev => !prev);
//     showControlsAndResetTimer();
//   };

//   const renderThumbnail = ({ item, index }) => {
//     const isCurrentVideo = index === currentVideoIndex;
//     const isFocused = focusedButton === `thumbnail_${index}`;
//     const imageSource = typeof item.thumbnailUrl === 'number'
//       ? item.thumbnailUrl
//       : { uri: item.thumbnailUrl };

//     return (
//       <Pressable
//         style={[
//           styles.playlistItem,
//           isFocused && styles.playlistItemFocused
//         ]}
//         onPress={() => playVideoFromList(item, index)}
//         onFocus={() => {
//           setFocusedButton(`thumbnail_${index}`);
//           showControlsAndResetTimer();
//         }}
//         onBlur={() => setFocusedButton(null)}
//       >
//         <Image
//           source={imageSource}
//           style={styles.playlistThumbnail}
//           resizeMode="cover"
//         />
//         {isCurrentVideo && (
//           <View style={styles.playingOverlay}>
//             <Icon name="play-circle" size={32} color="#FF0000" />
//           </View>
//         )}
//         <View style={styles.playlistInfo}>
//           <Text style={styles.playlistTitle} numberOfLines={2}>
//             {item.title}
//           </Text>
//           <Text style={styles.playlistDuration}>{item.duration}</Text>
//         </View>
//       </Pressable>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {/* Video Player */}
//       <Video
//         ref={videoRef}
//         source={videoUrl}
//         style={styles.videoPlayer}
//         controls={false}
//         paused={status.isPaused}
//         muted={status.isMuted}
//         resizeMode="contain"
//         onEnd={handleVideoEnd}
//         onLoadStart={() => setStatus(prev => ({ ...prev, isBuffering: true }))}
//         onLoad={meta => setStatus(prev => ({ ...prev, duration: meta.duration, isBuffering: false }))}
//         onProgress={progress => setStatus(prev => ({ ...prev, currentTime: progress.currentTime }))}
//         onError={(error) => console.error("Video Error:", error)}
//       />


//       {/* AR View & Jaadul Pitara Buttons - Floating on Video */}
//       {showControls && !status.isBuffering && (
//         <View style={styles.floatingButtons}>
//           {/* AR View Button */}
//           <Pressable
//             style={[
//               styles.arButton,
//               focusedButton === 'ar' && styles.buttonFocused
//             ]}
//             onPress={() => {
//               console.log('AR View pressed');
//               showControlsAndResetTimer();
//             }}
//             onFocus={() => {
//               setFocusedButton('ar');
//               showControlsAndResetTimer();
//             }}
//             onBlur={() => setFocusedButton(null)}
//           >
//             <Icon name="rotate-3d-variant" size={20} color="white" />
//             <Text style={styles.arButtonText}>AR View</Text>
//           </Pressable>

//           {/* Jaadul Pitara Button */}
//           <Pressable
//             style={[
//               styles.jaaduiButton,
//               focusedButton === 'jaadui' && styles.buttonFocused
//             ]}
//             onPress={() => {
//               setShowJaaduiPitara(true);
//               showControlsAndResetTimer();
//             }}
//             onFocus={() => {
//               setFocusedButton('jaadui');
//               showControlsAndResetTimer();
//             }}
//             onBlur={() => setFocusedButton(null)}
//           >
//             <Text style={styles.jaaduiButtonText}>Jaadui Pitara</Text>
//           </Pressable>
//         </View>
//       )}

//       {/* Invisible catch-all overlay */}
//       {!showControls && !status.isBuffering && (
//         <Pressable
//           style={styles.invisibleOverlay}
//           onPress={showControlsAndResetTimer}
//           onFocus={showControlsAndResetTimer}
//         >
//           <View />
//         </Pressable>
//       )}

//       {/* Loading Indicator */}
//       {status.isBuffering && (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="white" />
//           <Text style={styles.loadingText}>Loading...</Text>
//         </View>
//       )}

//       {/* Controls Overlay */}
//       {showControls && !status.isBuffering && (
//         <Pressable
//           style={styles.controlsOverlay}
//           onPress={showControlsAndResetTimer}
//         >
//           {/* Top Bar */}
//           <View style={styles.topBar}>
//             <Pressable
//               style={[
//                 styles.backButton,
//                 focusedButton === 'back' && styles.buttonFocused
//               ]}
//               onPress={() => navigation.goBack()}
//               onFocus={() => {
//                 setFocusedButton('back');
//                 showControlsAndResetTimer();
//               }}
//               onBlur={() => setFocusedButton(null)}
//             >
//               <Icon name="arrow-left" size={36} color="white" />
//             </Pressable>
//             <View style={styles.titleContainer}>
//               <Text style={styles.videoTitle}>{videoTitle}</Text>
//               <Text style={styles.videoSubtitle}>
//                 Week {weekId}, Day {dayId} - Lesson {currentVideoIndex + 1}
//               </Text>
//             </View>
//           </View>



//           {/* Spacer */}
//           <View style={styles.spacer} />

//           {/* Bottom Controls */}
//           <View style={styles.bottomControls}>
//             {/* Progress Bar */}
//             <View style={styles.progressContainer}>
//               <Text style={styles.timeText}>{formatTime(status.currentTime)}</Text>
//               <Slider
//                 style={styles.slider}
//                 minimumValue={0}
//                 maximumValue={status.duration}
//                 value={status.currentTime}
//                 minimumTrackTintColor="#FF0000"
//                 maximumTrackTintColor="rgba(255, 255, 255, 0.3)"
//                 thumbTintColor="#FF0000"
//                 onSlidingComplete={value => {
//                   if (videoRef.current) {
//                     videoRef.current.seek(value);
//                   }
//                   showControlsAndResetTimer();
//                 }}
//                 onFocus={showControlsAndResetTimer}
//               />
//               <Text style={styles.timeText}>{formatTime(status.duration)}</Text>
//             </View>


//             {/* Control Buttons Row */}
//             <View style={styles.controlsRow}>
//               {/* Left Controls - Play & Sound Only */}
//               <View style={styles.leftControls}>
//                 {/* Play/Pause */}
//                 <Pressable
//                   style={[
//                     styles.iconButton,
//                     focusedButton === 'play' && styles.buttonFocused
//                   ]}
//                   onPress={handlePlayPause}
//                   onFocus={() => {
//                     setFocusedButton('play');
//                     showControlsAndResetTimer();
//                   }}
//                   onBlur={() => setFocusedButton(null)}
//                   hasTVPreferredFocus={true}
//                 >
//                   <Icon
//                     name={status.isPaused ? "play" : "pause"}
//                     size={36}
//                     color="white"
//                   />
//                   <Text style={styles.buttonLabel}>
//                     {status.isPaused ? "Play" : "Stop"}
//                   </Text>
//                 </Pressable>

//                 {/* Sound */}
//                 <Pressable
//                   style={[
//                     styles.iconButton,
//                     focusedButton === 'sound' && styles.buttonFocused
//                   ]}
//                   onPress={handleMuteToggle}
//                   onFocus={() => {
//                     setFocusedButton('sound');
//                     showControlsAndResetTimer();
//                   }}
//                   onBlur={() => setFocusedButton(null)}
//                 >
//                   <Icon
//                     name={status.isMuted ? "volume-off" : "volume-high"}
//                     size={36}
//                     color="white"
//                   />
//                   <Text style={styles.buttonLabel}>Sound</Text>
//                 </Pressable>
//               </View>

//               {/* Right Controls - Next, Playlist, AutoPlay */}
//               <View style={styles.rightControls}>
//                 {/* Next */}
//                 {hasNextVideo && (
//                   <Pressable
//                     style={[
//                       styles.iconButton,
//                       focusedButton === 'next' && styles.buttonFocused
//                     ]}
//                     onPress={playNextVideo}
//                     onFocus={() => {
//                       setFocusedButton('next');
//                       showControlsAndResetTimer();
//                     }}
//                     onBlur={() => setFocusedButton(null)}
//                   >
//                     <Icon name="skip-next" size={36} color="white" />
//                     <Text style={styles.buttonLabel}>Next</Text>
//                   </Pressable>
//                 )}

//                 {/* Playlist Button */}
//                 <Pressable
//                   style={[
//                     styles.iconButton,
//                     focusedButton === 'playlist' && styles.buttonFocused
//                   ]}
//                   onPress={togglePlaylist}
//                   onFocus={() => {
//                     setFocusedButton('playlist');
//                     showControlsAndResetTimer();
//                   }}
//                   onBlur={() => setFocusedButton(null)}
//                 >
//                   <Icon name="playlist-play" size={36} color="white" />
//                   <Text style={styles.buttonLabel}>Playlist</Text>
//                 </Pressable>

//                 {/* AutoPlay */}
//                 <View style={styles.autoPlayContainer}>
//                   <Switch
//                     value={autoPlay}
//                     onValueChange={setAutoPlay}
//                     trackColor={{ false: '#767577', true: '#81b0ff' }}
//                     thumbColor={autoPlay ? '#f5dd4b' : '#f4f3f4'}
//                   />
//                   <Text style={styles.autoPlayText}>AutoPlay</Text>
//                 </View>
//               </View>
//             </View>

//           </View>
//         </Pressable>
//       )}

//       {/* Slide-Up Playlist Overlay - Like Prime Video */}
//       {showPlaylist && (
//         <Animated.View
//           style={[
//             styles.playlistOverlay,
//             {
//               transform: [{ translateY: playlistAnim }]
//             }
//           ]}
//         >
//           <View style={styles.playlistHeader}>
//             <Text style={styles.playlistHeaderTitle}>Episodes ({videoList.length})</Text>
//             <Pressable
//               style={styles.closeButton}
//               onPress={() => setShowPlaylist(false)}
//             >
//               <Icon name="close" size={32} color="white" />
//             </Pressable>
//           </View>

//           <FlatList
//             data={videoList}
//             renderItem={renderThumbnail}
//             keyExtractor={(item) => item.id}
//             contentContainerStyle={styles.playlistContent}
//           />
//         </Animated.View>
//       )}
//       {/* Jaadui Pitara Modal */}
//       <JaaduiPitaraModal
//         visible={showJaaduiPitara}
//         onClose={() => setShowJaaduiPitara(false)}
//         items={pitaraItems}
//         focusedButton={focusedButton}
//         setFocusedButton={setFocusedButton}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'black',
//   },
//   videoPlayer: {
//     width: '100%',
//     height: '100%',
//   },
//   invisibleOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//   },
//   loadingContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//   },
//   loadingText: {
//     color: 'white',
//     fontSize: 18,
//     marginTop: 10,
//   },
//   controlsOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0, 0, 0, 0.4)',
//     justifyContent: 'space-between',
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 40,
//     paddingBottom: 20,
//   },
//   backButton: {
//     padding: 10,
//     marginRight: 20,
//     borderRadius: 8,
//   },
//   buttonFocused: {
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     transform: [{ scale: 1.1 }],
//   },
//   titleContainer: {
//     flex: 1,
//   },
//   videoTitle: {
//     color: 'white',
//     fontSize: 28,
//     fontWeight: 'bold',
//   },
//   videoSubtitle: {
//     color: 'rgba(255, 255, 255, 0.8)',
//     fontSize: 16,
//     marginTop: 5,
//   },

//   // Floating Buttons (center-right of screen)
//   floatingButtons: {
//     position: 'absolute',
//     top: '45%',
//     bottom: 130,
//     right: 40,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     zIndex: 10,
//   },
//   arButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.6)',
//     paddingVertical: 12,
//     paddingHorizontal: 18,
//     borderRadius: 8,
//     gap: 8,
//     borderWidth: 1,
//     borderColor: 'rgba(255, 255, 255, 0.3)',
//   },
//   arButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   jaaduiButton: {
//     backgroundColor: '#FFFFFF',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//   },
//   jaaduiButtonText: {
//     color: '#0a0e28',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

//   spacer: {
//     flex: 1,
//   },
//   bottomControls: {
//     paddingHorizontal: 40,
//     paddingBottom: 30,
//   },
//   progressContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   slider: {
//     flex: 1,
//     marginHorizontal: 15,
//     height: 40,
//   },
//   timeText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   controlsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   leftControls: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 25,
//   },
//   rightControls: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   iconButton: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 12,
//     borderRadius: 8,
//   },
//   buttonLabel: {
//     color: 'white',
//     fontSize: 14,
//     marginTop: 5,
//   },
//   autoPlayContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },
//   autoPlayText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   // Playlist Overlay Styles
//   playlistOverlay: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height: '60%',
//     backgroundColor: 'rgba(10, 10, 10, 0.95)',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   playlistHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: 'rgba(255, 255, 255, 0.2)',
//   },
//   playlistHeaderTitle: {
//     color: 'white',
//     fontSize: 24,
//     fontWeight: 'bold',
//   },
//   closeButton: {
//     padding: 8,
//   },
//   playlistContent: {
//     padding: 20,
//   },
//   playlistItem: {
//     flexDirection: 'row',
//     marginBottom: 15,
//     borderRadius: 8,
//     overflow: 'hidden',
//     backgroundColor: 'rgba(255, 255, 255, 0.05)',
//   },
//   playlistItemFocused: {
//     backgroundColor: 'rgba(255, 255, 255, 0.15)',
//     transform: [{ scale: 1.02 }],
//   },
//   playlistThumbnail: {
//     width: 180,
//     height: 100,
//   },
//   playingOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     width: 180,
//     height: 100,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   },
//   playlistInfo: {
//     flex: 1,
//     padding: 15,
//     justifyContent: 'center',
//   },
//   playlistTitle: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 8,
//   },
//   playlistDuration: {
//     color: 'rgba(255, 255, 255, 0.7)',
//     fontSize: 14,
//   },
// });

// export default PlayerScreen;





import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  ActivityIndicator,
  BackHandler,
  FlatList,
  Image,
  Switch,
  Animated,
} from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Slider from '@react-native-community/slider';
import { jaaduiPitaraItems } from '../api/mockJaaduiPitara';
import JaaduiPitaraModal from '../components/JaaduiPitaraModal';
import NextVideoPopup from '../components/NextVideoPopup.';

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

const PlayerScreen = ({ route, navigation }) => {
  const videoRef = useRef(null);
  const hideTimerRef = useRef(null);
  const playlistAnim = useRef(new Animated.Value(400)).current;

  const {
    videoUrl,
    videoTitle = "Video",
    videoList = [],
    currentIndex = 0,
    weekId = 1,
    dayId = 1
  } = route.params || {};

  const [status, setStatus] = useState({
    isPaused: false,
    isMuted: false,
    isBuffering: true,
    duration: 0,
    currentTime: 0,
  });
  const [showControls, setShowControls] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(currentIndex);
  const [focusedButton, setFocusedButton] = useState(null);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showJaaduiPitara, setShowJaaduiPitara] = useState(false);
  
  // NEW: Next Video Popup States
  const [showNextVideoPopup, setShowNextVideoPopup] = useState(false);
  const [nextVideoCountdown, setNextVideoCountdown] = useState(5);
  const [videoEnded, setVideoEnded] = useState(false);
  const [userClosedPopup, setUserClosedPopup] = useState(false);

  const hasNextVideo = currentVideoIndex < videoList.length - 1;

  // Get Jaadui Pitara items for current lesson
  const currentLessonKey = `${weekId}_${dayId}_${currentVideoIndex + 1}`;
  const pitaraItems = jaaduiPitaraItems[currentLessonKey] || [];

  // Animate playlist slide up/down
  useEffect(() => {
    Animated.spring(playlistAnim, {
      toValue: showPlaylist ? 0 : 400,
      useNativeDriver: true,
      friction: 8,
    }).start();
  }, [showPlaylist]);

  useEffect(() => {
    const backAction = () => {
      if (showPlaylist) {
        setShowPlaylist(false);
        return true;
      }
      navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
    return () => backHandler.remove();
  }, [navigation, showPlaylist]);

  // NEW: Show Next Video Popup when 5 seconds left
  useEffect(() => {
    const timeRemaining = status.duration - status.currentTime;
    
    if (timeRemaining <= 5 && timeRemaining > 0 && hasNextVideo && !userClosedPopup && !videoEnded) {
      setShowNextVideoPopup(true);
      setNextVideoCountdown(Math.ceil(timeRemaining));
    } else {
      if (timeRemaining > 5) {
        setShowNextVideoPopup(false);
      }
    }
  }, [status.currentTime, status.duration, hasNextVideo, userClosedPopup, videoEnded]);

  const startHideTimer = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (!status.isPaused) {
      hideTimerRef.current = setTimeout(() => {
        setShowControls(false);
        setShowPlaylist(false);
      }, 5000);
    }
  };

  const showControlsAndResetTimer = () => {
    setShowControls(true);
    startHideTimer();
  };

  useEffect(() => {
    if (status.isPaused) {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      setShowControls(true);
    } else {
      startHideTimer();
    }
  }, [status.isPaused]);

  const handlePlayPause = () => {
    setStatus(prev => ({ ...prev, isPaused: !prev.isPaused }));
  };

  const handleMuteToggle = () => {
    setStatus(prev => ({ ...prev, isMuted: !prev.isMuted }));
    showControlsAndResetTimer();
  };

  // UPDATED: Handle video end with replay logic
  const handleVideoEnd = () => {
    setVideoEnded(true);
    setStatus(prev => ({ ...prev, isPaused: true }));
    
    // Only auto-play if user didn't close the popup
    if (autoPlay && hasNextVideo && !userClosedPopup) {
      playNextVideo();
    } else {
      setShowNextVideoPopup(false);
    }
  };

  // UPDATED: Reset states when playing next video
  const playNextVideo = () => {
    if (hasNextVideo) {
      const nextIndex = currentVideoIndex + 1;
      const nextVid = videoList[nextIndex];

      // Reset states
      setUserClosedPopup(false);
      setVideoEnded(false);
      setShowNextVideoPopup(false);

      navigation.replace('Player', {
        videoUrl: nextVid.videoUrl,
        videoTitle: nextVid.title,
        videoList: videoList,
        currentIndex: nextIndex,
        weekId: weekId,
        dayId: dayId,
      });
    }
  };

  const playVideoFromList = (video, index) => {
    setShowPlaylist(false);
    setUserClosedPopup(false);
    setVideoEnded(false);
    
    navigation.replace('Player', {
      videoUrl: video.videoUrl,
      videoTitle: video.title,
      videoList: videoList,
      currentIndex: index,
      weekId: weekId,
      dayId: dayId,
    });
  };

  const togglePlaylist = () => {
    setShowPlaylist(prev => !prev);
    showControlsAndResetTimer();
  };

  // NEW: Handle popup close
  const handlePopupClose = () => {
    setShowNextVideoPopup(false);
    setUserClosedPopup(true);
  };

  // NEW: Handle Play Now from popup
  const handlePlayNowFromPopup = () => {
    setShowNextVideoPopup(false);
    playNextVideo();
  };

  const renderThumbnail = ({ item, index }) => {
    const isCurrentVideo = index === currentVideoIndex;
    const isFocused = focusedButton === `thumbnail_${index}`;
    const imageSource = typeof item.thumbnailUrl === 'number'
      ? item.thumbnailUrl
      : { uri: item.thumbnailUrl };

    return (
      <Pressable
        style={[
          styles.playlistItem,
          isFocused && styles.playlistItemFocused
        ]}
        onPress={() => playVideoFromList(item, index)}
        onFocus={() => {
          setFocusedButton(`thumbnail_${index}`);
          showControlsAndResetTimer();
        }}
        onBlur={() => setFocusedButton(null)}
      >
        <Image
          source={imageSource}
          style={styles.playlistThumbnail}
          resizeMode="cover"
        />
        {isCurrentVideo && (
          <View style={styles.playingOverlay}>
            <Icon name="play-circle" size={32} color="#FF0000" />
          </View>
        )}
        <View style={styles.playlistInfo}>
          <Text style={styles.playlistTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.playlistDuration}>{item.duration}</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {/* Video Player */}
      <Video
        ref={videoRef}
        source={videoUrl}
        style={styles.videoPlayer}
        controls={false}
        paused={status.isPaused}
        muted={status.isMuted}
        resizeMode="contain"
        onEnd={handleVideoEnd}
        onLoadStart={() => setStatus(prev => ({ ...prev, isBuffering: true }))}
        onLoad={meta => setStatus(prev => ({ ...prev, duration: meta.duration, isBuffering: false }))}
        onProgress={progress => setStatus(prev => ({ ...prev, currentTime: progress.currentTime }))}
        onError={(error) => console.error("Video Error:", error)}
      />

      {/* AR View & Jaadul Pitara Buttons */}
      {showControls && !status.isBuffering && (
        <View style={styles.floatingButtons}>
          <Pressable
            style={[
              styles.arButton,
              focusedButton === 'ar' && styles.buttonFocused
            ]}
            onPress={() => {
              console.log('AR View pressed');
              showControlsAndResetTimer();
            }}
            onFocus={() => {
              setFocusedButton('ar');
              showControlsAndResetTimer();
            }}
            onBlur={() => setFocusedButton(null)}
          >
            <Icon name="rotate-3d-variant" size={20} color="white" />
            <Text style={styles.arButtonText}>AR View</Text>
          </Pressable>

          <Pressable
            style={[
              styles.jaaduiButton,
              focusedButton === 'jaadui' && styles.buttonFocused
            ]}
            onPress={() => {
              setShowJaaduiPitara(true);
              showControlsAndResetTimer();
            }}
            onFocus={() => {
              setFocusedButton('jaadui');
              showControlsAndResetTimer();
            }}
            onBlur={() => setFocusedButton(null)}
          >
            <Text style={styles.jaaduiButtonText}>Jaadui Pitara</Text>
          </Pressable>
        </View>
      )}

      {/* Invisible catch-all overlay */}
      {!showControls && !status.isBuffering && (
        <Pressable
          style={styles.invisibleOverlay}
          onPress={showControlsAndResetTimer}
          onFocus={showControlsAndResetTimer}
        >
          <View />
        </Pressable>
      )}

      {/* Loading Indicator */}
      {status.isBuffering && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="white" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

      {/* Controls Overlay */}
      {showControls && !status.isBuffering && (
        <Pressable
          style={styles.controlsOverlay}
          onPress={showControlsAndResetTimer}
        >
          <View style={styles.topBar}>
            <Pressable
              style={[
                styles.backButton,
                focusedButton === 'back' && styles.buttonFocused
              ]}
              onPress={() => navigation.goBack()}
              onFocus={() => {
                setFocusedButton('back');
                showControlsAndResetTimer();
              }}
              onBlur={() => setFocusedButton(null)}
            >
              <Icon name="arrow-left" size={36} color="white" />
            </Pressable>
            <View style={styles.titleContainer}>
              <Text style={styles.videoTitle}>{videoTitle}</Text>
              <Text style={styles.videoSubtitle}>
                Week {weekId}, Day {dayId} - Lesson {currentVideoIndex + 1}
              </Text>
            </View>
          </View>

          <View style={styles.spacer} />

          <View style={styles.bottomControls}>
            <View style={styles.progressContainer}>
              <Text style={styles.timeText}>{formatTime(status.currentTime)}</Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={status.duration}
                value={status.currentTime}
                minimumTrackTintColor="#FF0000"
                maximumTrackTintColor="rgba(255, 255, 255, 0.3)"
                thumbTintColor="#FF0000"
                onSlidingComplete={value => {
                  if (videoRef.current) {
                    videoRef.current.seek(value);
                  }
                  showControlsAndResetTimer();
                }}
                onFocus={showControlsAndResetTimer}
              />
              <Text style={styles.timeText}>{formatTime(status.duration)}</Text>
            </View>

            <View style={styles.controlsRow}>
              <View style={styles.leftControls}>
                {/* UPDATED: Play/Pause/Replay Button */}
                <Pressable
                  style={[
                    styles.iconButton,
                    focusedButton === 'play' && styles.buttonFocused
                  ]}
                  onPress={() => {
                    if (videoEnded) {
                      // Replay current video
                      if (videoRef.current) {
                        videoRef.current.seek(0);
                        setStatus(prev => ({ ...prev, isPaused: false }));
                        setVideoEnded(false);
                        setUserClosedPopup(false);
                      }
                    } else {
                      handlePlayPause();
                    }
                  }}
                  onFocus={() => {
                    setFocusedButton('play');
                    showControlsAndResetTimer();
                  }}
                  onBlur={() => setFocusedButton(null)}
                  hasTVPreferredFocus={true}
                >
                  <Icon
                    name={videoEnded ? "replay" : (status.isPaused ? "play" : "pause")}
                    size={36}
                    color="white"
                  />
                  <Text style={styles.buttonLabel}>
                    {videoEnded ? "Replay" : (status.isPaused ? "Play" : "Stop")}
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.iconButton,
                    focusedButton === 'sound' && styles.buttonFocused
                  ]}
                  onPress={handleMuteToggle}
                  onFocus={() => {
                    setFocusedButton('sound');
                    showControlsAndResetTimer();
                  }}
                  onBlur={() => setFocusedButton(null)}
                >
                  <Icon
                    name={status.isMuted ? "volume-off" : "volume-high"}
                    size={36}
                    color="white"
                  />
                  <Text style={styles.buttonLabel}>Sound</Text>
                </Pressable>
              </View>

              <View style={styles.rightControls}>
                {hasNextVideo && (
                  <Pressable
                    style={[
                      styles.iconButton,
                      focusedButton === 'next' && styles.buttonFocused
                    ]}
                    onPress={playNextVideo}
                    onFocus={() => {
                      setFocusedButton('next');
                      showControlsAndResetTimer();
                    }}
                    onBlur={() => setFocusedButton(null)}
                  >
                    <Icon name="skip-next" size={36} color="white" />
                    <Text style={styles.buttonLabel}>Next</Text>
                  </Pressable>
                )}

                <Pressable
                  style={[
                    styles.iconButton,
                    focusedButton === 'playlist' && styles.buttonFocused
                  ]}
                  onPress={togglePlaylist}
                  onFocus={() => {
                    setFocusedButton('playlist');
                    showControlsAndResetTimer();
                  }}
                  onBlur={() => setFocusedButton(null)}
                >
                  <Icon name="playlist-play" size={36} color="white" />
                  <Text style={styles.buttonLabel}>Playlist</Text>
                </Pressable>

                <View style={styles.autoPlayContainer}>
                  <Switch
                    value={autoPlay}
                    onValueChange={setAutoPlay}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={autoPlay ? '#f5dd4b' : '#f4f3f4'}
                  />
                  <Text style={styles.autoPlayText}>AutoPlay</Text>
                </View>
              </View>
            </View>
          </View>
        </Pressable>
      )}

      {/* Playlist Overlay */}
      {showPlaylist && (
        <Animated.View
          style={[
            styles.playlistOverlay,
            { transform: [{ translateY: playlistAnim }] }
          ]}
        >
          <View style={styles.playlistHeader}>
            <Text style={styles.playlistHeaderTitle}>Episodes ({videoList.length})</Text>
            <Pressable
              style={styles.closeButton}
              onPress={() => setShowPlaylist(false)}
            >
              <Icon name="close" size={32} color="white" />
            </Pressable>
          </View>

          <FlatList
            data={videoList}
            renderItem={renderThumbnail}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.playlistContent}
          />
        </Animated.View>
      )}

      {/* Jaadui Pitara Modal */}
      <JaaduiPitaraModal
        visible={showJaaduiPitara}
        onClose={() => setShowJaaduiPitara(false)}
        items={pitaraItems}
        focusedButton={focusedButton}
        setFocusedButton={setFocusedButton}
      />

      {/* NEW: Next Video Popup */}
      <NextVideoPopup
        visible={showNextVideoPopup}
        onClose={handlePopupClose}
        onPlayNow={handlePlayNowFromPopup}
        nextVideo={hasNextVideo ? videoList[currentVideoIndex + 1] : null}
        countdown={nextVideoCountdown}
        focusedButton={focusedButton}
        setFocusedButton={setFocusedButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
  },
  invisibleOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
    marginTop: 10,
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 40,
    paddingBottom: 20,
  },
  backButton: {
    padding: 10,
    marginRight: 20,
    borderRadius: 8,
  },
  buttonFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    transform: [{ scale: 1.1 }],
  },
  titleContainer: {
    flex: 1,
  },
  videoTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  videoSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginTop: 5,
  },
  floatingButtons: {
    position: 'absolute',
    bottom: 130,
    top: '55%',      
    right: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  arButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  arButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
  },
  jaaduiButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  jaaduiButtonText: {
    color: '#0a0e28',
    fontSize: 15,
    fontWeight: 'bold',
  },
  spacer: {
    flex: 1,
  },
  bottomControls: {
    paddingHorizontal: 40,
    paddingBottom: 30,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  slider: {
    flex: 1,
    marginHorizontal: 15,
    height: 40,
  },
  timeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  buttonLabel: {
    color: 'white',
    fontSize: 14,
    marginTop: 5,
  },
  autoPlayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  autoPlayText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  playlistOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: 'rgba(10, 10, 10, 0.95)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  playlistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  playlistHeaderTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
  },
  playlistContent: {
    padding: 20,
  },
  playlistItem: {
    flexDirection: 'row',
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  playlistItemFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    transform: [{ scale: 1.02 }],
  },
  playlistThumbnail: {
    width: 180,
    height: 100,
  },
  playingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 180,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  playlistInfo: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  playlistTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  playlistDuration: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
});

export default PlayerScreen;
