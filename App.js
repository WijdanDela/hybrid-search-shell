import React from "react";
import { SafeAreaView, StyleSheet, StatusBar, Platform } from "react-native";
import { WebView } from "react-native-webview";

export default function App() {
    return (
        <SafeAreaView style={styles.safe}>
            <WebView
                source={{ uri: "https://www.google.com" }}
                style={styles.webview}
                startInLoadingState={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
        backgroundColor: "#fff",
    },
    webview: {
        flex: 1,
    },
});