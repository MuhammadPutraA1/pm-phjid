import { router, useLocalSearchParams } from "expo-router"
import { View, Image, ScrollView } from "react-native"
import data from "../data.json"
import { Card, Chip, IconButton,Text } from "react-native-paper";

export default function Detail() {
    const params = useLocalSearchParams();
    const foodId = params?.id;
    const food = data.foods.find(item => item.id === 
    foodId) || data.foods[0];
    return(
        <ScrollView>
        <View style={{ height: 250, position: 'relative'}}>
            <Image source={{ uri: food.image}} style={{ width:'100%', height:'100%', resizeMode: 'cover'}}/>
            <IconButton
            icon="arrow-left"
            size={24}
            style={{position: 'absolute', top: 50, left: 16, backgroundColor: 'rgb(0,0,0,0,5'}}
            iconColor="#fff"
            onPress={() => { router.back(); }}
            />
        </View> 

        <View style={{ padding: 16, marginTop:-40}}>
            <Card style={{ marginBottom: 16, borderRadius: 16}}>
                <Card.Content>
                    <Text variant="headlineMedium" style={{ fontSize: 28, fontWeight: 'bold', marginBottom:8, textAlign:'center'}}>
                    {food.name}
                    </Text>
                    <View style={{ flexDirection: 'row' , gap: 8, marginBottom: 10, alignItems: 'center', justifyContent: 'center', marginTop: 10 }}>
                        <Chip icon="map-marker" style={{alignSelf: 'flex-start'}}>
                            {food.origin}
                        </Chip>
                    </View>
                     <View style={{ marginBottom: 20 }}>
             {/* Deskripsi */}
          <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 6 }}>
            Deskripsi:
          </Text>
          <Text style={{ textAlign: "justify", color: "#444", lineHeight: 20 }}>
            {food.description}
          </Text>
        </View>
        </Card.Content>
            </Card>
            
        <View style={{marginBottom: 1}}>
        <Card style={{ marginBottom: 16, borderRadius: 16}}>
            <Card.Content>
             <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 6 }}>
             Bahan-Bahan:
            </Text>
            {food.ingredients.map((item, index) => (
            <Text key={index} style={{ color: "#444", lineHeight: 20 }}> • {item}
            </Text>
        ))}
        </Card.Content>
        </Card>
        </View>
                        <View style={{}}>
                            <Card style={{ marginBottom: 16, borderRadius: 16}}>
                                <Card.Content>
                            <Text style={{fontSize: 12, color:'#666', marginBottom: 4}}>
                                Waktu memasak
                            </Text>
                            
                            <Text style={{ fontSize:16 ,fontWeight: 'bold'}}>
                                {food.cookingTime}
                            </Text>
                                </Card.Content>
                            </Card>
                        </View>
                        <View style={{}}>
                            <Card style={{ marginBottom: 16, borderRadius: 16}}>
                                <Card.Content>
                            <Text style={{fontSize: 16, color: '#666', marginBottom: 4, marginTop: 10}}>
                            porsi
                            </Text>
                            <Text style={{ fontSize:16 ,fontWeight: 'bold'}}>
                                {food.servings}
                            </Text>
                            </Card.Content>
                            </Card>
                        </View>

                        <View style={{marginBottom: 1}}>
        <Card style={{ marginBottom: 16, borderRadius: 16}}>
            <Card.Content>
             <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 6 }}>
             Cara memasak:
            </Text>
            {food.preparation.map((item, index) => (
            <Text key={index} style={{ color: "#444", lineHeight: 20 }}> • {item}
            </Text>
        ))}
        </Card.Content>
        </Card>
        </View>
        </View>
       </ScrollView>
    )
}