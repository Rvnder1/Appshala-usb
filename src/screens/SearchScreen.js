// SearchScreen.js
import React, { useState, useEffect, useRef } from 'react';
import AppshalaLogo from '../../assets/logo.svg';
import {
    View,
    TextInput,
    FlatList,
    Text,
    TouchableOpacity,
    Image,
    StyleSheet,
    Animated,
    Pressable,
    Dimensions,
    ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchVideos } from '../api/mockApiService';
import PropTypes from 'prop-types';

// Keep these in sync with HomeScreen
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
const menuItems = [
    { id: 'home', icon: 'home-variant-outline', label: 'Home' },
    { id: 'search', icon: 'magnify', label: 'Search' },
    { id: 'ar', icon: 'scan-helper', label: 'View In AR' },
    { id: 'attendance', icon: 'account-multiple-outline', label: 'Attendance' },
];

// MenuItem component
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

// VideoCard component matching HomeScreen
const VideoCard = React.memo(({ video, onPress, onFocus, isFocused }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    
    const imageSource = typeof video.thumbnailUrl === 'number'
        ? video.thumbnailUrl
        : (video.thumbnailUrl ? { uri: video.thumbnailUrl } : require('../../assets/logo.png'));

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
                onPress={() => onPress && onPress(video)}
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

export default function SearchScreen({ navigation }) {
    // Search state
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [searchHistory, setSearchHistory] = useState([]);
    const [videos, setVideos] = useState([]);
    const [filteredVideos, setFilteredVideos] = useState([]);
    const [popularVideos, setPopularVideos] = useState([]);
    const [focusedVideoId, setFocusedVideoId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    
    // Sidebar/focus state (match HomeScreen)
    const [focusedItem, setFocusedItem] = useState('search');
    const [isSidebarExpanded, setSidebarExpanded] = useState(false);
    const sidebarWidthAnim = useRef(new Animated.Value(SIDEBAR_COLLAPSED_WIDTH)).current;
    
    // Ref for search input
    const searchInputRef = useRef(null);

    useEffect(() => {
        Animated.timing(sidebarWidthAnim, {
            toValue: isSidebarExpanded ? SIDEBAR_WIDTH : SIDEBAR_COLLAPSED_WIDTH,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isSidebarExpanded]);

    // Auto-focus search input on load
    useEffect(() => {
        setTimeout(() => {
            searchInputRef.current?.focus();
        }, 300);
    }, []);

    // Load initial videos and popular videos
    useEffect(() => {
        const loadVideos = async () => {
            setIsLoading(true);
            try {
                const res = await fetchVideos();
                const data = res?.data?.videos || [];
                setVideos(data);
                setFilteredVideos([]);
                setPopularVideos(data.slice(0, 15)); // First 15 as popular
            } catch (e) {
                console.warn('fetchVideos error', e);
            }
            setIsLoading(false);
        };
        loadVideos();
    }, []);

    // Load search history from AsyncStorage
    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem('searchHistory');
                if (raw) setSearchHistory(JSON.parse(raw));
            } catch (e) {
                console.warn('history load error', e);
            }
        })();
    }, []);

    // Suggestions and filtering
    useEffect(() => {
        handleSuggestions();
        handleFilterVideos();
    }, [query, videos]);

    const saveToHistory = async (term) => {
        try {
            const newHistory = [term, ...searchHistory.filter(i => i !== term)].slice(0, 10);
            setSearchHistory(newHistory);
            await AsyncStorage.setItem('searchHistory', JSON.stringify(newHistory));
        } catch (e) {
            console.warn('save history error', e);
        }
    };

    const deleteHistoryItem = async (term) => {
        try {
            const newHistory = searchHistory.filter(i => i !== term);
            setSearchHistory(newHistory);
            await AsyncStorage.setItem('searchHistory', JSON.stringify(newHistory));
        } catch (e) {
            console.warn('delete history error', e);
        }
    };

    const clearAllHistory = async () => {
        try {
            setSearchHistory([]);
            await AsyncStorage.removeItem('searchHistory');
        } catch (e) {
            console.warn('clear history error', e);
        }
    };

    const handleSuggestions = () => {
        if (!query || query.length === 0) return setSuggestions([]);
        
        // Get suggestions from video titles
        const videoSuggestions = videos
            .filter(v => v.title.toLowerCase().includes(query.toLowerCase()))
            .map(v => v.title)
            .slice(0, 5);
        
        setSuggestions(videoSuggestions);
    };

    const handleFilterVideos = () => {
        if (!query || query.length === 0) {
            setFilteredVideos([]);
            return;
        }
        const results = videos.filter(v => (v.title || '').toLowerCase().includes(query.toLowerCase()));
        setFilteredVideos(results);
    };

    const onSearch = (term) => {
        setQuery(term);
        if (term && term.length > 0) {
            saveToHistory(term);
        }
        setSidebarExpanded(false);
        searchInputRef.current?.blur();
    };

    const clearSearch = () => {
        setQuery('');
        setFilteredVideos([]);
        setSuggestions([]);
        searchInputRef.current?.focus();
    };

    const handleVideoPress = (video) => {
        if (!video) return;
        const videoList = query.length > 0 ? filteredVideos : popularVideos;
        navigation.navigate('Player', {
            videoTitle: video.title,
            videoUrl: video.videoUrl,
            videoList: videoList,
            currentIndex: videoList.findIndex(v => v.id === video.id),
        });
    };

    const displayVideos = query.length > 0 ? filteredVideos : popularVideos;
    const showHistory = query.length === 0 && searchHistory.length > 0;

    return (
        <View style={styles.container}>
            {/* Sidebar */}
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
                            onPress={(id) => {
                                setFocusedItem(id);
                                if (id === 'home') {
                                    navigation.navigate('Home');
                                }
                            }}
                        />
                    ))}
                </LinearGradient>
            </Animated.View>

            {/* Main content */}
            <View style={styles.mainContent}>
                {/* Top Header with Search Bar and Logo */}
                <View style={styles.topHeader}>
                    <View style={[styles.searchBar, query.length > 0 && styles.searchBarFocused]}>
                        <Icon name="magnify" size={24} color={COLORS.gray} />
                        <TextInput
                            ref={searchInputRef}
                            style={styles.searchInput}
                            placeholder="Search videos, lessons..."
                            placeholderTextColor={COLORS.gray}
                            value={query}
                            onChangeText={setQuery}
                            returnKeyType="search"
                            onSubmitEditing={() => onSearch(query)}
                            onFocus={() => setSidebarExpanded(false)}
                        />
                        {query.length > 0 && (
                            <TouchableOpacity onPress={clearSearch} style={styles.clearBtn}>
                                <Icon name="close-circle" size={20} color={COLORS.gray} />
                            </TouchableOpacity>
                        )}
                    </View>
                    
                    <View style={styles.logoHeaderContainer}>
                        <AppshalaLogo width={50} height={50} />
                    </View>
                </View>

                {/* Suggestions + History */}
                {(suggestions.length > 0 || showHistory) && (
                    <View style={styles.suggestionsContainer}>
                        {suggestions.length > 0 && query.length > 0 && (
                            <View style={styles.suggestionSection}>
                                <Text style={styles.sectionTitle}>Suggestions</Text>
                                {suggestions.map((s, idx) => (
                                    <TouchableOpacity
                                        key={s + idx}
                                        onPress={() => onSearch(s)}
                                        style={styles.suggestionBtn}
                                    >
                                        <Icon name="magnify" size={18} color={COLORS.gray} style={{ marginRight: 8 }} />
                                        <Text style={styles.suggestionText}>{s}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {showHistory && (
                            <View style={styles.historySection}>
                                <View style={styles.historySectionHeader}>
                                    <Text style={styles.sectionTitle}>Recent Searches</Text>
                                    {searchHistory.length > 0 && (
                                        <TouchableOpacity onPress={clearAllHistory} style={styles.clearAllBtn}>
                                            <Text style={styles.clearAllText}>Clear all</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                                <View style={styles.historyContainer}>
                                    {searchHistory.slice(0, 8).map((h, idx) => (
                                        <View key={h + idx} style={styles.historyChipWrapper}>
                                            <TouchableOpacity
                                                onPress={() => onSearch(h)}
                                                style={styles.historyChip}
                                            >
                                                <Icon name="history" size={16} color={COLORS.gray} style={{ marginRight: 6 }} />
                                                <Text style={styles.historyChipText}>{h}</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity 
                                                onPress={() => deleteHistoryItem(h)}
                                                style={styles.deleteHistoryBtn}
                                            >
                                                <Icon name="close" size={16} color={COLORS.gray} />
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        )}
                    </View>
                )}

                {/* Results Title */}
                {query.length > 0 && !isLoading && (
                    <Text style={styles.resultsTitle}>
                        {filteredVideos.length} {filteredVideos.length === 1 ? 'Result' : 'Results'} for "{query}"
                    </Text>
                )}

                {query.length === 0 && !isLoading && (
                    <Text style={styles.resultsTitle}>Popular Videos</Text>
                )}

                {/* Loading State */}
                {isLoading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={COLORS.white} />
                        <Text style={styles.loadingText}>Loading videos...</Text>
                    </View>
                )}

                {/* Video Grid */}
                {!isLoading && (
                    <FlatList
                        data={displayVideos}
                        numColumns={5}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.videoGrid}
                        renderItem={({ item }) => (
                            <VideoCard
                                video={item}
                                isFocused={focusedVideoId === item.id}
                                onPress={handleVideoPress}
                                onFocus={() => {
                                    setFocusedVideoId(item.id);
                                    setSidebarExpanded(false);
                                }}
                            />
                        )}
                        ListEmptyComponent={() => (
                            <View style={styles.emptyContainer}>
                                <Icon name="video-off-outline" size={64} color={COLORS.gray} />
                                <Text style={styles.emptyText}>No results found</Text>
                                <Text style={styles.emptySubtext}>Try a different search term</Text>
                            </View>
                        )}
                    />
                )}
            </View>
        </View>
    );
}

SearchScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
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
    mainContent: {
        flex: 1,
        marginLeft: SIDEBAR_COLLAPSED_WIDTH,
        paddingTop: 50,
        paddingHorizontal: 50,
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
    searchInput: {
        marginLeft: 12,
        color: COLORS.white,
        flex: 1,
        fontSize: 16,
    },
    clearBtn: {
        padding: 4,
    },
    logoHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    suggestionsContainer: {
        marginBottom: 30,
    },
    suggestionSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    suggestionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginBottom: 6,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    suggestionText: {
        color: COLORS.white,
        fontSize: 15,
    },
    historySection: {
        marginTop: 10,
    },
    historySectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    clearAllBtn: {
        padding: 4,
    },
    clearAllText: {
        color: COLORS.accent,
        fontSize: 14,
        fontWeight: '600',
    },
    historyContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    historyChipWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 20,
        paddingLeft: 12,
    },
    historyChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingRight: 8,
    },
    historyChipText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '500',
    },
    deleteHistoryBtn: {
        padding: 6,
        paddingRight: 10,
    },
    resultsTitle: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 20,
    },
    videoGrid: {
        paddingBottom: 50,
    },
    videoCard: {
        width: 196,
        marginRight: 20,
        marginBottom: 20,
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
        backgroundColor: '#2a2f5a',
    },
    videoDuration: {
        position: 'absolute',
        bottom: 30,
        right: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    durationText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '600',
    },
    videoInfo: {
        padding: 8,
        height: 45,
    },
    videoTitle: {
        color: COLORS.white,
        fontSize: 13,
        fontWeight: '600',
    },
    loadingContainer: {
        padding: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        color: COLORS.gray,
        fontSize: 16,
        marginTop: 16,
    },
    emptyContainer: {
        padding: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: '600',
        marginTop: 16,
    },
    emptySubtext: {
        color: COLORS.gray,
        fontSize: 16,
        marginTop: 8,
    },
});
