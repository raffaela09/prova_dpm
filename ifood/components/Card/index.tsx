import { View, Text, Image, TouchableOpacity } from "react-native"
import { styles } from "./style"
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Float } from "react-native/Libraries/Types/CodegenTypes";

type Props = {
    uriImage: string,
    title: string,
    subTitle: string,
    star: Float,
    location: string,
    time: string
}

export default function Card({uriImage, title, subTitle, star, location, time}: Props){
    return(
        <View style={styles.card}>
            <Image style={styles.img} source={{uri: uriImage}}/>

            <View style={styles.boxTitle}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subTitle}>{subTitle}</Text>
            </View>
            <View style={styles.infoBox}>
                <View style={styles.item}>
                    <FontAwesome name="star" size={24} color="yellow" />
                    <Text>{star}</Text>
                </View>
                <View style={styles.item}>
                    <FontAwesome name="map-pin" size={24} color="#999999" />
                    <Text>{location}</Text>
                </View>
                <View style={styles.item}>
                    <FontAwesome name="clock-o" size={24} color="#999999" />
                    <Text>{time}</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.textBnt}>Explore</Text>
            </TouchableOpacity>
        </View>
    )
}