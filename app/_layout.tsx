import { useEffect, useState } from "react";
import { StyleSheet, SafeAreaView, View, FlatList, TouchableOpacity, Alert, Text, Button } from "react-native";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";

const allFruits = [
  { id: '1', icon: 'apple', color: '#D32F2F' },
  { id: '2', icon: 'apple', color: '#388E3C' },
  { id: '3', icon: 'apple', color: '#FBC02D' },
  { id: '4', icon: 'apple', color: '#F57C00' },
  { id: '5', icon: 'apple', color: '#7B1FA2' },
  { id: '6', icon: 'apple', color: '#00796B' },
  { id: '7', icon: 'apple', color: '#E91E63' },
  { id: '8', icon: 'apple', color: '#512DA8' },
  { id: '9', icon: 'apple', color: '#F06292' },
  { id: '10', icon: 'apple', color: '#0097A7' },
  { id: '11', icon: 'apple', color: '#FFC107' },
  { id: '12', icon: 'apple', color: '#689F38' },
  { id: '13', icon: 'apple', color: '#795548' },
  { id: '14', icon: 'apple', color: '#00BCD4' },
  { id: '15', icon: 'apple', color: '#C2185B' },
];

export default function App() {
  const [highlightedIds, setHighlightedIds] = useState<string[]>([]);
  const [shuffledData, setShuffledData] = useState(allFruits);
  const [userChoice, setUserChoice] = useState<string[]>([]);
  const [isSelectable, setIsSelectable] = useState(false);
  const [time, setTime] = useState<number>(5);
  const [correctAnswer,setCorrectAnswer]=useState<number>(0);

  useEffect(() => {
    const shuffled = [...allFruits].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3).map((item) => item.id);
    setHighlightedIds(selected);
    setUserChoice([]);

    let countdown = 5;
    setTime(countdown);
    setIsSelectable(false);

    const interval = setInterval(() => {
      countdown--;
      setTime(countdown);

      if (countdown <= 0) {
        clearInterval(interval);
        setShuffledData((prev) => [...prev].sort(() => 0.5 - Math.random()));
        setIsSelectable(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleChoice = (id: string) => {
    if (!isSelectable) {
      Alert.alert('Warning!', 'The selection will be active after 5 seconds');
      return;
    }
    if (userChoice.length < 3) {
      setUserChoice([...userChoice, id]);
    } else {
      Alert.alert('Warning!', 'You only have 3 choices.');
    }
  };


const handleCheck = () => {
  let correct = 0;

  highlightedIds.forEach((id) => {
    if (userChoice.includes(id)) {
      correct++;
    }
  });

  setCorrectAnswer(correct);  

  if (correct === 3) {
    Alert.alert('Tebrikler!', 'You Win! ✅');
  } else {
    Alert.alert('Üzgünüm!', `Kaybettiniz ❌\nNumber of correct: ${correct}/3`);
  }
};



  const handleComplete = () => {
    Alert.alert('Your choices:', userChoice.join(', '));
  };

  return (
    <SafeAreaView style={[styles.main]}>
      <View style={styles.container}>
        <Text style={{ color: 'white', marginBottom: 10 }}>Time: {time}</Text>
        <FlatList
          data={shuffledData}
          numColumns={3}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isHighlighted = highlightedIds.includes(item.id);
            const isSelected = userChoice.includes(item.id);
            const timeCheck=time>0
            return (
              <View
                style={[
                  styles.item,
                  isHighlighted &&  timeCheck && { borderColor: 'red' },
                  isSelected && { borderColor: '#00e8ff' }
                ]}
              >
                <TouchableOpacity onPress={() => handleChoice(item.id)} style={{ cursor: 'pointer' }}>
                  <Icon name={item.icon} size={50} color={item.color} />
                </TouchableOpacity>
                
               
              </View>
              
            );
 
          }}
        />
    <TouchableOpacity style={styles.button} onPress={()=> handleCheck()}>
      <Text style={styles.buttonText}>Complete</Text>
    </TouchableOpacity>


 
      </View>

    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main: {
    backgroundColor: '#4e9017',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  container: {
    backgroundColor: 'green',
    padding: 10,
    alignItems: 'center',
    width: 500,
 


 
  },
  item: {
    width: 100,
    height: 100,
    backgroundColor: '#e7e7e7',
    margin: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 7,
    borderColor: 'yellow',
    borderRadius: 10,
 
  },

 buttonContainer: {
  marginTop: 20,
  justifyContent: 'center',
  alignItems: 'center',
},

button: {
  backgroundColor: '#14548c',
  width: 100,
  height: 60,
  borderRadius: 5,
  justifyContent: 'center',  
  alignItems: 'center',      
  display: 'flex',     
  marginTop: 40

},

buttonText: {
  color: 'white',
  fontSize: 16,
  textAlign: 'center',
},

});
