module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-worklets/plugin', // Add this line for worklets
    // 'react-native-reanimated/plugin', // This should already be here
  ],
};
