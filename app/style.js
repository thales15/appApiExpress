import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFFFFF',
        backgroundColor: '#2563EB',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        textAlign: 'center',
        marginBottom: 16,
        maxWidth: 170,
        alignSelf: "center"
    },

    mensagem: {
        fontSize: 15,
        color: '#f3f5f6',
        backgroundColor: '#374151',
        textAlign: 'center',
        marginVertical: 12,
        borderRadius: 12,
        padding: 12,
        marginVertical: 10,
    },

    lista: {
        backgroundColor: '#374151',
        borderRadius: 12,
        padding: 12,
        marginVertical: 10,
    },

    itemLista: {
        fontSize: 16,
        color: '#f3f5f6',
        marginBottom: 15,
        textAlign:"center",
    },

    botao: {
        backgroundColor: 'red',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },

    botaoTexto: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },




})

export default styles;