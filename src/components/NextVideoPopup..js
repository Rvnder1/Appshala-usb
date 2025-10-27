import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const NextVideoPopup = ({
  visible,
  onClose,
  onPlayNow,
  nextVideo,
  countdown,
  focusedButton,
  setFocusedButton,
}) => {
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  if (!visible || !nextVideo) return null;

  const imageSource = typeof nextVideo.thumbnailUrl === 'number'
    ? nextVideo.thumbnailUrl
    : { uri: nextVideo.thumbnailUrl };

  return (
    <Animated.View
      style={[
        styles.popupContainer,
        { opacity: fadeAnim }
      ]}
    >
      <View style={styles.popupContent}>
        {/* Close Button */}
        <Pressable
          style={styles.closeButton}
          onPress={onClose}
          onFocus={() => setFocusedButton('popup_close')}
          onBlur={() => setFocusedButton(null)}
        >
          <Icon name="close" size={24} color="white" />
        </Pressable>

        {/* Title */}
        <Text style={styles.popupTitle}>Next Video in .. {countdown}</Text>

        {/* Video Info */}
        <View style={styles.videoInfo}>
          <Image
            source={imageSource}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.textInfo}>
            <Text style={styles.videoTitle} numberOfLines={2}>
              {nextVideo.title}
            </Text>
            <Text style={styles.videoDescription} numberOfLines={1}>
              {nextVideo.description || 'Video Description'}
            </Text>
          </View>
        </View>

        {/* Play Now Button */}
        <Pressable
          style={[
            styles.playNowButton,
            focusedButton === 'play_now' && styles.playNowButtonFocused
          ]}
          onPress={onPlayNow}
          onFocus={() => setFocusedButton('play_now')}
          onBlur={() => setFocusedButton(null)}
        >
          <Icon name="play" size={24} color="black" />
          <Text style={styles.playNowText}>Play Now</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  popupContainer: {
    position: 'absolute',
    top: 40,
    right: 40,
    backgroundColor: 'rgba(30, 30, 30, 0.95)',
    borderRadius: 12,
    padding: 20,
    width: 400,
    zIndex: 100,
  },
  popupContent: {
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  popupTitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    marginBottom: 12,
  },
  videoInfo: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  thumbnail: {
    width: 120,
    height: 68,
    borderRadius: 8,
    marginRight: 12,
  },
  textInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  videoTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  videoDescription: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
  },
  playNowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  playNowButtonFocused: {
    backgroundColor: '#f0f0f0',
    transform: [{ scale: 1.05 }],
  },
  playNowText: {
    color: 'black',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NextVideoPopup;
