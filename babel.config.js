module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // react-native-worklets/plugin is required by react-native-reanimated v4
    // MUST be listed last
    'react-native-worklets/plugin',
  ],
};
