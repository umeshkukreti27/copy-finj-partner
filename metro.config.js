const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

module.exports = (async () => {
  const defaultConfig = await getDefaultConfig(__dirname);

  const {
    resolver: { sourceExts, assetExts }
  } = defaultConfig;

  const customConfig = {
    transformer: {
      babelTransformerPath: require.resolve('react-native-svg-transformer'),
    },
    resolver: {
      assetExts: assetExts.filter(ext => ext !== 'svg'),  // Exclude svg from asset extensions
      sourceExts: [...sourceExts, 'svg'],                // Add svg to source extensions
    },
  };

  return mergeConfig(defaultConfig, customConfig);
})();
