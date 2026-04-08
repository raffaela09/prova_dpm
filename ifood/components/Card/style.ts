import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    card: {
        width: 300,
        height: 350,
        backgroundColor: 'white',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 12,
        borderRadius: 10
    },
    img: {
        width: 250,
        height: 150,
        borderRadius: 12
    },
    title: {
        fontWeight: 'bold',
        marginTop: 10,
        fontSize: 20,
    },
    boxTitle: {
        width: 250,
    },
    subTitle: {
        color:"#999999"
    },
    infoBox: {
        flexDirection: 'row',
        gap: 4, 
        marginTop: 20
    }, 
    item: {
        flexDirection: 'row',
        margin: 6,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7
    },
    button:{
        width: 250,
        height: 40,
        backgroundColor: 'blue',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10
    },
    textBnt: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 17
    }
})