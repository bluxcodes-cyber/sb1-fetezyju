const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Garantir que todos os paths sejam strings válidas
config.resolver.platforms = ['native', 'android', 'ios'];

// Configurar aliases de forma segura
config.resolver.alias = {
  '@': path.resolve(__dirname, './'),
};

// Configurar extensões de arquivo
config.resolver.sourceExts = ['js', 'jsx', 'ts', 'tsx', 'json'];

// Configurar transformações
config.transformer.minifierPath = require.resolve('metro-minify-terser');

module.exports = config;