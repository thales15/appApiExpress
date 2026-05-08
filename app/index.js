import {useEffect, useState} from 'react';
import { Text, View } from "react-native";

export default function Index() {
  const [msg, setMsg] = useState("Carregando...");
  const [lista, setLista] = useState([]);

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
  }, []);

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
        <Text style={{fontWeight: 'bold'}}>Rota dados:</Text>
        <Text style={{color: 'blue'}}>{msg}</Text>
      </View>
      <View>
        <Text style={{fontWeight: 'bold'}}>Rota lista:</Text>
        {lista.map(item => (
          <Text key={item.id}>- {item.nome}</Text>
        ))}
      </View>
    </View>
  );
}
