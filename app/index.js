import { useEffect, useState } from 'react';
import { Text, View, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { Link } from 'expo-router';
import styles from './style.js';

export default function Index() {
  const [msg, setMsg] = useState("Carregando...");
  const [lista, setLista] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const ip = '127.0.0.1';

    //busca do dado mensagem
    fetch(`http://${ip}:4000/dados`)
      .then(res => res.json())
      .then(json => setMsg(json.message));

    //busca da lista 
    fetch(`http://${ip}:4000/lista`)
      .then(res => res.json())
      .then(json => setLista(json));

    fetch(`http://${ip}:4000/usuarios`)
      .then(res => res.json())
      .then(json => setUsers(json));
  }, []);

  const renderItem = ({ item }) => (
    <Text style={styles.itemLista}>{item.nome}</Text>
  )
  return (
    <ScrollView>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          gap: 20
        }}
      >
        <Link href="/cadastro" asChild style={styles.botao}>
          <TouchableOpacity>
            <Text style={styles.botaoTexto}>Cadastrar usuários</Text>
          </TouchableOpacity>
        </Link>
        <View>
          <Text style={styles.titulo}>Rota dados:</Text>
          <Text style={styles.mensagem}>{msg}</Text>
        </View>
        <View>
          <Text style={styles.titulo}>Rota lista:</Text>

          <FlatList
            data={lista}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            style={styles.lista}
          />

        </View>

        <View>

          <Text style={styles.titulo}>Dados</Text>

          <View style={styles.lista}>

            {users.map(user => (
              <Text key={user.id} style={styles.itemLista}>{user.name} - {user.email} - {user.status}</Text>
            ))}

          </View>
        </View>
      </View>
    </ScrollView>
  );
}
