import {useState} from 'react' 
import {View, Text , StyleSheet, Image , ScrollView, KeyboardAvoidingView, Platform, Alert} from 'react-native'

import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { Link } from 'expo-router'   


export default function Index(){

   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
    


    function handleSignup(){
        if(!email.trim() || !password.trim()){
            Alert.alert("Entrar", "Preencha todos os campos!");
            return;
        }
        //Alert.alert("Entrar", "Função de entrar acionada!");
        //console.log(email, password);
        Alert.alert("Bem vindo " + email + "!");

    }



    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.select({ ios: "padding", android: "height" })}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <Image
              source={require("@/assets/img1.png")}
              style={styles.illustration}
            />
            <Text style={styles.title}>Bora Codar </Text>
            <Text style={styles.title}>Entrar </Text>
            <Text style={styles.subtitle}>
              Faça login com uma das contas abaixo ou crie uma nova para começar
            </Text>

            <View style={styles.form}>
              <Input placeholder="E-mail" keyboardType="email-address" onChangeText={text => setEmail(text)}/> {/* dentro do onchange pode se passar apenas o console.log */}

              <Input placeholder="Senha" secureTextEntry onChangeText={Text => setPassword(Text)}/>
              <Button label="Entrar" onPress={handleSignup} />
            </View>
            <Text style={styles.footerText}>
              Nao tem uma conta?{" "}
              <Link href="/signup" style={styles.footerLink}>
                {" "}
                Cadastre-se aqui.
              </Link>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );

}

const styles = StyleSheet.create({
    container:{
        
    flex : 1,
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#fdfdfd",
    padding:32,
    },

    illustration: {
        width: "100%" ,
        height: 330,
        resizeMode: "contain",
        marginTop: 32,

    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#000000",
    },

    subtitle:{
        fontSize: 16,
        color: "#666666",
        textAlign: "center",
        marginTop: 16,
    },

    form:{
        marginTop:24,
        gap:12,
    },

    footerText:{
        textAlign: "center",
        color: "#666666",
        marginTop: 24,
    },

    footerLink:{
        color: "#007bff",
        fontWeight: 700,
    }
})