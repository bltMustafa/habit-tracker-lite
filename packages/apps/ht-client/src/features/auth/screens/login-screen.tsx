import { SafeAreaView, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
    },
});

export default function LoginScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.container}>
                <Text style={styles.title}>Login</Text>
            </View>
        </SafeAreaView>
    );
}

