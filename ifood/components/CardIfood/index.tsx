import { View, Text, Image } from "react-native";
import { styles } from "./style";

type Props ={
    uri: string,
    title: string
}

export default function CardIfood({uri, title}: Props){
    return(
        <View style={styles.container}>
            <Image source={{uri}} style={styles.img}/>
            <Text style={styles.title}>{title}</Text>
        </View>
    )
}