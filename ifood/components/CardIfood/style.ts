// import { styles } from './../Card/style';
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: 110,
        height: 130,
        backgroundColor: '#f1f1f1',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        shadowColor: 'black',
        gap: 10,
        margin: 5
    },
    img: {
        width: 50,
        height: 50,
        borderRadius: 999,
    },
    title: {
        fontWeight: "600"
    }
})