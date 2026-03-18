// --- Step 1: Add this line at the top ---
const path = require('path');
const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
    const config = await createExpoWebpackConfigAsync(env, argv);

    config.module.rules.push({
        test: /\.js$/,
        loader: 'babel-loader',
        // --- Step 2: Change this 'include' section ---
        include: [
            // This now targets the entire directory, not just one file
            path.resolve(__dirname, 'node_modules/@ptomasroos/react-native-multi-slider')
        ],
    });

    config.resolve.fallback = {
        ...config.resolve.fallback,
        "crypto": require.resolve("crypto-browserify"),
        "stream": require.resolve("stream-browserify"),
        "vm": require.resolve("vm-browserify"),
    };

    return config;
};