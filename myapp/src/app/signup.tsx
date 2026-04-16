import {View, Text , StyleSheet, Image , ScrollView, KeyboardAvoidingView, Platform} from 'react-native'

import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { Link } from 'expo-router'   


export default function Signup(){
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.select({ ios: "padding", android: "height" })}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <Image
              source={require("@/assets/img2.png")}
              style={styles.illustration}
            />
            <Text style={styles.title}>Bora Codar 2</Text>
            <Text style={styles.title}>Cadastrar </Text>
            <Text style={styles.subtitle}>
            Crie uma conta para acessar.
            </Text>

            <View style={styles.form}>
            <Input placeholder="Nome" />
              <Input placeholder="E-mail" keyboardType="email-address" />
              <Input placeholder="Senha" secureTextEntry />
              <Input placeholder="Confirmar Senha" secureTextEntry />
              <Button label="Cadastrar" />
            </View>
            <Text style={styles.footerText}>
              Já tem uma conta?{" "}
              <Link href="/" style={styles.footerLink}>
                {" "}
                Entre aqui.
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