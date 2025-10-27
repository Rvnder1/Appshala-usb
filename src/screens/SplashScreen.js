// import React, {useEffect, useRef} from 'react';
// import {View, Animated, Image, TVEventHandler, StyleSheet} from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const SplashScreen = ({navigation}) => {
//   const scaleAnim = useRef(new Animated.Value(0.8)).current;
//   const opacityAnim = useRef(new Animated.Value(0)).current;

//   let tvEventHandler = null;

//   useEffect(() => {
//     // Animate logo scale and opacity
//     Animated.parallel([
//       Animated.timing(scaleAnim, {
//         toValue: 1,
//         duration: 1500,
//         useNativeDriver: true,
//       }),
//       Animated.timing(opacityAnim, {
//         toValue: 1,
//         duration: 2000,
//         useNativeDriver: true,
//       }),
//     ]).start();

//     tvEventHandler = new TVEventHandler();
//     tvEventHandler.enable(null, (cmp, evt) => {
//       if (evt && evt.eventType === 'select') {
//         navigation.replace('Home');
//       }
//     });

//     // Auto navigate after 4 seconds
//     const timer = setTimeout(() => {
//       navigation.replace('Home');
//     }, 4000);

//     return () => {
//       clearTimeout(timer);
//       if (tvEventHandler) {
//         tvEventHandler.disable();
//         tvEventHandler = null;
//       }
//     };
//   }, [navigation, scaleAnim, opacityAnim]);

//   return (
//     <LinearGradient colors={['#0d1440', '#04071a']} style={styles.container}>
//       <Animated.Image
//         source={require('../../assets/logo.png')}
//         style={[styles.logo, {opacity: opacityAnim, transform: [{scale: scaleAnim}]}]}
//         resizeMode="contain"
//       />
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 300,
//     height: 300,
//   },
// });

// // export default SplashScreen;
// import React, { useEffect, useRef } from 'react';
// import { View, Animated, Image, StyleSheet, useTVEventHandler } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// const SplashScreen = ({ navigation }) => {
//   const scaleAnim = useRef(new Animated.Value(0.8)).current;
//   const opacityAnim = useRef(new Animated.Value(0)).current;

//   // Modern way to handle TV events using the hook
//   useTVEventHandler((evt) => {
//     if (evt && evt.eventType === 'select') {
//       navigation.replace('Home');
//     }
//   });

//   useEffect(() => {
//     // Animate logo scale and opacity
//     Animated.parallel([
//       Animated.timing(scaleAnim, {
//         toValue: 1,
//         duration: 1500,
//         useNativeDriver: true,
//       }),
//       Animated.timing(opacityAnim, {
//         toValue: 1,
//         duration: 2000,
//         useNativeDriver: true,
//       }),
//     ]).start();

//     // Auto navigate after 4 seconds
//     const timer = setTimeout(() => {
//       navigation.replace('Home');
//     }, 4000);

//     // Cleanup the timer on component unmount
//     return () => clearTimeout(timer);
//   }, [navigation, scaleAnim, opacityAnim]);

//   return (
//     <LinearGradient colors={['#0d1440', '#04071a']} style={styles.container}>
//       <Animated.Image
//         source={require('../../assets/logo.png')}
//         style={[styles.logo, { opacity: opacityAnim, transform: [{ scale: scaleAnim }] }]}
//         resizeMode="contain"
//       />
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 300,
//     height: 300,
//   },
// });

// export default SplashScreen;
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTVEventHandler } from 'react-native';

// Import your SVG logo as a React component
import Logo from '../../assets/logo.svg';

const SplashScreen = ({ navigation }) => {
  // Create animated values for opacity and scale, managed with useRef
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // Set up a TV event handler to listen for the "select" button press
  useTVEventHandler((evt) => {
    // If the user presses "select" (or "OK"), immediately navigate to Home
    if (evt && evt.eventType === 'select') {
      navigation.replace('Home');
    }
  });

  // useEffect hook runs once when the component mounts
  useEffect(() => {
    // Start a parallel animation: fade in the logo while it scales up
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 1500, // Animation takes 1.5 seconds
        useNativeDriver: true, // Offloads the animation to the native UI thread for smoothness
      }),
      // Using a spring animation gives a more natural, less robotic feel
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4, // Controls the bounciness of the spring
        useNativeDriver: true,
      }),
    ]).start();

    // Set a timer to automatically navigate to the Home screen after 4 seconds
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 4000);

    // This is a cleanup function. If the user navigates away before 4 seconds,
    // it will clear the timer to prevent a state update on an unmounted component.
    return () => clearTimeout(timer);
  }, [navigation, opacityAnim, scaleAnim]);

  return (
    <LinearGradient
      colors={['#0d1440', '#04071a']} // Dark, immersive gradient background
      style={styles.container}
    >
      <Animated.View style={{
        opacity: opacityAnim,       // Bind the animated opacity value
        transform: [{ scale: scaleAnim }] // Bind the animated scale value
      }}>
        {/* Render your SVG logo with a specified size */}
        <Logo width={300} height={300} />
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0e28', // A fallback color in case the gradient fails
  },
});

export default SplashScreen;
