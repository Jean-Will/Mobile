import { StyleSheet, TextInput , TextInputProps} from "react-native"

export function Input({...rest}: TextInputProps){
    return(
        <TextInput style={styles.input} {...rest}/> 
    )
}
{/* o {placeholder e uma forama abreviada para pode chamar em baixo no componente apenas {placeholder} */}
{/* O ...rest Serve para passar todas as porps por definicao assim que eu colocar */}
const styles = StyleSheet.create({
    input: {
        height: 53,
        width: 250,
        borderColor : "#cccccc",
        borderWidth: 1,
        borderRadius: 8,
        fontSize: 16,
        paddingLeft:12
    },
    
})