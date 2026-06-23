import {useEffect, useState} from 'react';
import { Text, View , FlatList, ScrollView} from "react-native";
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

  const renderItem = ({item}) => (
    <Text style={styles.itemLista}>{item.nome}</Text>
  )
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20
      }}
    >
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
          
          />
      
      </View>

       <Text >Dados</Text>
      <ScrollView >
        <View >

          <View >
            {users.map(user => (
              <Text key={user.id}>{user.name} - {user.email} - {user.status}</Text>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
