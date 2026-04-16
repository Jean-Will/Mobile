import { StyleSheet  , Text, TouchableOpacity, TouchableOpacityProps} from "react-native";

type ButtonProps = TouchableOpacityProps & {
    label: string;
}

export function Button({label, ...rest}: TouchableOpacityProps & {label: string}){
    return(
        <TouchableOpacity style={styles.container} activeOpacity={0.7} {...rest}>
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 58,
        backgroundColor: "#007bff",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    label: {
        width:250,
        fontSize: 16,
        fontWeight: "bold",
        color: "#ffffff",
        paddingLeft: 12,
    }

})