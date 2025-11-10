import { SafeAreaView } from "react-native-safe-area-context";
import { Text, Card } from "react-native-paper";
import { View , Image, FlatList} from "react-native";
import foodJSON from "../data.json"
import { useEffect, useState } from "react";
import { Link } from "expo-router";

export default function Home() {
    const [foodData, setFoodData] = useState<any>([])

    useEffect(()=> {
        try{
            setFoodData(foodJSON.foods);
        } catch (error) {
            console.error('gabisa akses data makanan', error)
        }
    },[]);

    const renderFood =({item} : {item : any}) => (
        <View style={{flex: 1, margin: 8 }}>
            <Link href={{ pathname: '/detail', params: {id: item.id},}} asChild>
            <Card style={{ height: 220 , backgroundColor: '#ffff'}}>
                    <View style={{ margin: 8}}>
                       <Image 
                        source={{ uri: item.image }}
                        style={{ width: '100%', height: 120, resizeMode: 'cover', borderRadius: 8 }}
                        />

                    </View>
                    <Card.Content style={{ paddingTop: 8 }} >
                        <Text variant="titleMedium" style={{  fontWeight:'bold', textAlign:'center', marginBottom:4}}
                        >{item.name}</Text>
                        <Text variant="bodySmall" style={{textAlign: 'center', color:'#666'}}>{item.region}</Text>
                    </Card.Content>
                </Card>
            </Link>
                
            </View> 
    );

    return(
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{ padding:16 }}>
                <Text variant="headlineMedium" style={{color: 'blue', textAlign: 'center', marginBottom: 16, fontWeight: 'bold'}}>Menu Makanan </Text>
            </View>   
            <FlatList
            data={foodData}
            renderItem={renderFood}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={{ padding: 10 }}
            showsVerticalScrollIndicator={false}
            ></FlatList>
        </SafeAreaView>
    )
}