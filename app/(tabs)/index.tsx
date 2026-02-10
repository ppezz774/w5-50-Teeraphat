import { View, TextInput, Button, StyleSheet, Text, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id : string,
    name : string,
    price : string
}

export default function Home(){

    const [allBook, setAllBook] = useState<Book[]>([])


    useEffect(() => {
        loadBook()
    },   [allBook])

    async function loadBook(){
        const data = await AsyncStorage.getItem("book")
        if(data !== null){
            setAllBook(JSON.parse(data))
        }
        
    }


    async function removeBook(id:string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)
        
    }


   return (
    <View style={styles.page}>
      <View style={styles.listBorder}>
        <FlatList
          data={allBook}
          
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>รหัส : {item.id}</Text>
              <Text>เรื่อง : {item.name}</Text>
              <Text>ราคา : {item.price}</Text>

              <TouchableOpacity onPress={() => removeBook(item.id)}>
                <Text style={{color: "red"}}>ลบ</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </View>
  )
}

                    
            
                

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 12,
    backgroundColor: "#EAF4FF"
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
    color: "#1E3A8A"
  },
  listBorder: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 8,
    backgroundColor: "#fff",
  },
  item: {
    borderBottomWidth: 1,
    borderColor: "#E3F2FD",
    paddingVertical: 8,
    
  },
  delete: {
    color: "red",
    textAlign: "right",
    marginTop: 4,
  }
})