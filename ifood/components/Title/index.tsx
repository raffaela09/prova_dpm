import { View, Text } from "react-native"
import { styles } from "./style"

type Props ={
    text: string,
    subText: string
}

export default function Title({text, subText}: Props){
    return(
        <View style={styles.areaTitle}>
            <Text style={styles.textTitle}>{text}</Text>
            <Text style={styles.textMore}>{subText}</Text>
        </View>
    )
}