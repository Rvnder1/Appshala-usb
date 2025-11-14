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

// --- USB Service Import ---
import { findContentDirectory, loadContentManifest } from '../services/usbService';

// --- Local Assets ---
import AppshalaLogo from '../../assets/logo.svg';

// ----- CONSTANTS -----
const { width } = Dimensions.get('window');
const COLORS = {
  background: '#0a0e28',
  sidebar: '#060920',
  white: '#FFFFFF',
  gray: '#a9a9a6',
  darkCard: '#1a1f3a',
  accent: '#00D9FF',
};
const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 80;

// ----- STATIC DATA -----
const menuItems = [
  { id: 'home', icon: 'home-variant-outline', label: 'Home' },
  { id: 'search', icon: 'magnify', label: 'Search' },
  // { id: 'ar', icon: 'scan-helper', label: 'View In AR' },
  // { id: 'attendance', icon: 'account-multiple-outline', label: 'Attendance' },
];

// ----- REUSABLE COMPONENTS -----

const MenuItem = React.memo(({ item, isFocused, isExpanded, onFocus, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const iconName = isFocused ? item.icon.replace('-outline', '') : item.icon;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.15 : 1,
      useNativeDriver: true,
      tension: 50,
      friction: 5,
    }).start();
  }, [isFocused]);

  return (
    <Pressable
      onPress={() => onPress(item.id)}
      onFocus={() => onFocus(item.id)}
      android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
      style={[
        styles.menuItem,
        !isExpanded && styles.menuItemCollapsed,
        isFocused && styles.menuItemFocused
      ]}
    >
      {isFocused && <View style={styles.activeIndicator} />}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Icon 
          name={iconName} 
          size={24} 
          color={isFocused ? COLORS.white : COLORS.gray} 
        />
      </Animated.View>
      {isExpanded && (
        <Text style={[styles.menuItemLabel, { color: isFocused ? COLORS.white : COLORS.gray }]}>
          {item.label}
        </Text>
      )}
    </Pressable>
  );
});

const SearchBar = React.memo(({ isFocused, onFocus, onBlur, onSearch }) => (
  <Pressable
    style={[styles.searchBar, isFocused && styles.searchBarFocused]}
    onFocus={onFocus}
    onBlur={onBlur}
    onPress={onSearch}
  >
    <Icon name="magnify" size={24} color={COLORS.gray} />
    <Text style={styles.searchPlaceholder}>Search videos, lessons...</Text>
  </Pressable>
));

const TopHeader = React.memo(({ searchFocused, onSearchFocus, onSearchBlur, onSearch }) => (
  <View style={styles.topHeader}>
    <SearchBar
      isFocused={searchFocused}
      onFocus={onSearchFocus}
      onBlur={onSearchBlur}
      onSearch={onSearch}
    />
    
    <View style={styles.logoHeaderContainer}>
      <AppshalaLogo width={50} height={50} />
    </View>
  </View>
));

const SessionBanner = React.memo(({ onStartPress, isFocused, onFocus, onBlur, bannerVideo, baseContentPath }) => {
  if (!bannerVideo || !baseContentPath) {
    return (
      <View style={[styles.sessionBanner, { justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.darkCard }]}>
        <ActivityIndicator color={COLORS.white} />
        <Text style={{ color: COLORS.white, marginTop: 10 }}>Loading banner...</Text>
      </View>
    );
  }

  const bannerImageSource = { uri: `file://${baseContentPath}/${bannerVideo.thumbnail_file}` };

  return (
    <Pressable
      style={[styles.sessionBanner, isFocused && styles.sessionBannerFocused]}
      onPress={onStartPress}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <ImageBackground
        source={bannerImageSource}
        style={styles.bannerImage}
        imageStyle={{ borderRadius: 20 }}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.7)']}
          style={styles.bannerOverlay}
        >
          <Text style={styles.bannerSubtitle}>Good Morning,</Text>
          <Text style={styles.bannerTitle}>{bannerVideo.title}</Text>
          <Text style={styles.bannerDetails}>{bannerVideo.duration}</Text>
          <View style={styles.startButton}>
            <Icon name="play" size={22} color={COLORS.background} />
            <Text style={styles.startButtonText}>Start session</Text>
          </View>
        </LinearGradient>
      </ImageBackground>
    </Pressable>
  );
});

const VideoCard = React.memo(({ video, onPress, onFocus, isFocused }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  
  const imageSource = { uri: video.thumbnailUrl };

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.1 : 1,
      useNativeDriver: true,
      tension: 50,
      friction: 7,
    }).start();
  }, [isFocused]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        style={[styles.videoCard, isFocused && styles.videoCardFocused]}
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
    </Animated.View>
  );
});

const DaySection = React.memo(({ weekId, dayId, dayName, videos, onVideoPress, onFocus }) => {
  const [focusedVideoId, setFocusedVideoId] = useState(null);

  return (
    <View style={styles.daySection}>
      <Text style={styles.daySectionTitle}>
        Week {weekId} | {dayName}
      </Text>

      {videos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No videos available for this day.</Text>
        </View>
      ) : (
        <FlatList
          horizontal
          data={videos}
          renderItem={({ item }) => (
            <VideoCard
              video={item}
              isFocused={focusedVideoId === item.id}
              onPress={onVideoPress}
              onFocus={() => {
                setFocusedVideoId(item.id);
                onFocus();
              }}
            />
          )}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ width: 20 }} />}
          contentContainerStyle={{ paddingVertical: 10 }}
        />
      )}
    </View>
  );
});

// ----- MAIN SCREEN -----
const HomeScreen = ({ navigation }) => {
  // UI State
  const [focusedItem, setFocusedItem] = useState('home');
  const [isBannerFocused, setIsBannerFocused] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isSidebarExpanded, setSidebarExpanded] = useState(false);
  const sidebarWidthAnim = useRef(new Animated.Value(SIDEBAR_COLLAPSED_WIDTH)).current;

  // USB Content State
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [baseContentPath, setBaseContentPath] = useState('');
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);

  // Sidebar Animation
  useEffect(() => {
    Animated.spring(sidebarWidthAnim, {
      toValue: isSidebarExpanded ? SIDEBAR_WIDTH : SIDEBAR_COLLAPSED_WIDTH,
      useNativeDriver: false,
      duration: 200,
    }).start();
  }, [isSidebarExpanded]);

  // Initialize USB Content
// In your HomeScreen.js
useEffect(() => {
  const initializeContent = async () => {
    setIsLoading(true);
    setError(null);

    // Step 1: Load the manifest from the app's assets.
    const manifest = await loadContentManifest();
    if (!manifest) {
      setError('Failed to load built-in curriculum. App may be corrupted.');
      setIsLoading(false);
      return;
    }
    setContent(manifest);

    // Step 2: Now, find the USB drive with the videos.
    const contentPath = await findContentDirectory();
    if (contentPath) {
      setBaseContentPath(contentPath);
    } else {
      setError('Curriculum loaded, but could not find the USB drive with video files. Please connect the USB drive and restart.');
    }

    setIsLoading(false);
  };

  initializeContent();
}, []);

  const handleVideoPress = useCallback((video, dayId, lessonIndex) => {
    if (!content || !baseContentPath || !video?.video_file) {
      console.warn("Content not ready or video file missing.");
      return;
    }
  
    const currentWeek = content.weeks[currentWeekIndex];
    const currentDay = currentWeek.days.find(d => d.day_id === dayId);
    const dayVideos = currentDay?.lessons || [];

    const videoListWithPaths = dayVideos.map(lesson => ({
      id: lesson.id,
      title: lesson.title,
      videoUrl: `file://${baseContentPath}/${lesson.video_file}`,
      thumbnailUrl: `file://${baseContentPath}/${lesson.thumbnail_file}`,
      duration: lesson.duration,
    }));

    navigation.navigate('Player', {
      videoTitle: video.title,
      videoUrl: `file://${baseContentPath}/${video.video_file}`,
      videoList: videoListWithPaths,
      currentIndex: lessonIndex,
      weekId: currentWeek.week_id,
      dayId: dayId,
    });
  }, [navigation, content, baseContentPath, currentWeekIndex]);

  const handleWeekSelect = (weekIndex) => {
    setCurrentWeekIndex(weekIndex);
  };

  const handleSearch = () => {
    console.log('Search pressed');
  };

  const renderWeekButton = useCallback(({ item, index }) => (
    <Pressable
      onPress={() => handleWeekSelect(index)}
      onFocus={() => setSidebarExpanded(false)}
      style={[styles.weekBtn, currentWeekIndex === index && styles.weekBtnSelected]}
      android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
    >
      {currentWeekIndex === index && (
        <Icon name="check" size={18} color={COLORS.background} style={{ marginRight: 8 }} />
      )}
      <Text style={[styles.weekBtnText, currentWeekIndex === index && styles.weekBtnTextSelected]}>
        {item.week_name}
      </Text>
    </Pressable>
  ), [currentWeekIndex]);

  // Loading State
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.white} />
        <Text style={styles.infoText}>Searching for USB Content...</Text>
        <Text style={[styles.infoText, { fontSize: 14, marginTop: 10, color: COLORS.gray }]}>
          Looking for "Adharshila" folder on external storage...
        </Text>
      </View>
    );
  }

  // Error State
  if (error || !content) {
    return (
      <View style={styles.centerContainer}>
        <Icon name="usb-flash-drive-outline" size={80} color="#FF6B6B" />
        <Text style={styles.errorTitle}>Content Not Found</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <Text style={styles.errorInstructions}>
          Please ensure:
          {'\n'}• USB drive is connected
          {'\n'}• USB contains "Adharshila" folder
          {'\n'}• Folder has content_manifest.json file
          {'\n\n'}Restart the app after connecting USB
        </Text>
      </View>
    );
  }

  // Main Render
  const currentWeek = content.weeks[currentWeekIndex];
  const bannerVideo = content?.weeks[0]?.days[0]?.lessons[0];

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.sidebar, { width: sidebarWidthAnim }]}>
        <LinearGradient
          colors={['rgba(6, 9, 32, 1)', 'rgba(6, 9, 32, 0.95)', 'rgba(6, 9, 32, 0)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.sidebarGradient}
        >
          {menuItems.map((item) => (
            <MenuItem
              key={item.id}
              item={item}
              isFocused={focusedItem === item.id}
              isExpanded={isSidebarExpanded}
              onFocus={(id) => {
                setFocusedItem(id);
                setSidebarExpanded(true);
              }}
              onPress={(id) => setFocusedItem(id)}
            />
          ))}
        </LinearGradient>
      </Animated.View>

      <ScrollView style={styles.mainContent} contentContainerStyle={{ paddingBottom: 50 }}>
        <TopHeader
          searchFocused={isSearchFocused}
          onSearchFocus={() => {
            setIsSearchFocused(true);
            setSidebarExpanded(false);
          }}
          onSearchBlur={() => setIsSearchFocused(false)}
          onSearch={handleSearch}
        />

        <SessionBanner
          onStartPress={() => bannerVideo && handleVideoPress(bannerVideo, 1, 0)}
          isFocused={isBannerFocused}
          onFocus={() => {
            setIsBannerFocused(true);
            setSidebarExpanded(false);
          }}
          onBlur={() => setIsBannerFocused(false)}
          bannerVideo={bannerVideo}
          baseContentPath={baseContentPath}
        />

        <View style={{ marginTop: 30 }}>
          <FlatList
            horizontal
            data={content.weeks}
            renderItem={renderWeekButton}
            keyExtractor={(item) => item.week_id.toString()}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {currentWeek.days.map((day) => {
          const videosWithPaths = day.lessons.map(lesson => ({
            ...lesson,
            thumbnailUrl: `file://${baseContentPath}/${lesson.thumbnail_file}`,
          }));

          return (
            <DaySection
              key={day.day_id}
              weekId={currentWeek.week_id}
              dayId={day.day_id}
              dayName={day.day_name}
              videos={videosWithPaths}
              onVideoPress={(video) => {
                const lessonIndex = day.lessons.findIndex(l => l.id === video.id);
                handleVideoPress(video, day.day_id, lessonIndex);
              }}
              onFocus={() => setSidebarExpanded(false)}
            />
          );
        })}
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
    paddingHorizontal: 50,
    marginLeft: SIDEBAR_COLLAPSED_WIDTH,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    zIndex: 10,
  },
  sidebarGradient: {
    flex: 1,
    paddingTop: 30,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 15,
    marginBottom: 12,
    borderRadius: 8,
    position: 'relative',
  },
  menuItemCollapsed: {
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  menuItemFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    width: 3,
    height: '60%',
    backgroundColor: COLORS.white,
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
  menuItemLabel: {
    fontSize: 16,
    marginLeft: 14,
    fontWeight: '500',
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkCard,
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 10,
    width: 450,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  searchBarFocused: {
    borderColor: COLORS.white,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  searchPlaceholder: {
    color: COLORS.gray,
    fontSize: 16,
    marginLeft: 12,
  },
  logoHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginTop: 15,
    minHeight: 200,
  },
  daySectionTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10
  },
  videoCard: {
    width: 196,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.darkCard,
  },
  videoCardFocused: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 15,
  },
  videoThumbnail: {
    width: '100%',
    height: 110.5,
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
    fontSize: 10,
    fontWeight: '600'
  },
  videoInfo: {
    padding: 8,
    height: 45
  },
  videoTitle: {
    color: COLORS.white,
    fontSize: 13,
    textTransform: 'capitalize',
    fontWeight: '600'
  },
  emptyContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.gray,
    fontSize: 16,
    fontWeight: '600',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 40,
  },
  infoText: {
    marginTop: 20,
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
  errorTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginTop: 20,
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 18,
    color: COLORS.white,
    textAlign: 'center',
    paddingHorizontal: 40,
    marginBottom: 20,
  },
  errorInstructions: {
    fontSize: 16,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default HomeScreen;
