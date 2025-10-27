// // src/components/DaySelector.js

// import React from 'react';
// import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';

// const COLORS = { /* Use the same COLORS object as in HomeScreen */ };

// const DaySelector = ({ selectedDayId, onSelectDay }) => {
//   // Assuming 7 days per week
//   const days = Array.from({ length: 7 }, (_, i) => ({ id: i + 1, name: `Day ${i + 1}` }));

//   return (
//     <View style={styles.container}>
//       <FlatList
//         horizontal
//         data={days}
//         keyExtractor={(item) => item.id.toString()}
//         showsHorizontalScrollIndicator={false}
//         renderItem={({ item }) => {
//           const isSelected = selectedDayId === item.id;
//           return (
//             <Pressable
//               style={[styles.dayButton, isSelected && styles.dayButtonSelected]}
//               onPress={() => onSelectDay(item.id)}
//             >
//               <Text style={[styles.dayText, isSelected && styles.dayTextSelected]}>
//                 {item.name}
//               </Text>
//             </Pressable>
//           );
//         }}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     marginTop: 20,
//   },
//   dayButton: {
//     paddingVertical: 10,
//     paddingHorizontal: 25,
//     backgroundColor: '#1a1f3a',
//     borderRadius: 30,
//     marginRight: 15,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth:4,
//     borderColor:'transparent',
//   },
//   dayButtonSelected: {
//     backgroundColor: '#FFFFFF',
//   },
//   // NEW: Add focus state with white border
//   dayButtonFocused: {
//     borderColor: '#FFFFFF',
//     borderWidth: 4,
//     transform: [{ scale: 1.05 }],
//   },
//   dayText: {
//     color: '#a9a9a6',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   dayTextSelected: {
//     color: '#0a0e28',
//   },
// });

// export default DaySelector;
// src/components/DaySelector.js

import React, { useState } from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';

const COLORS = {
  background: '#0a0e28',
  sidebar: '#060920',
  white: '#FFFFFF',
  gray: '#a9a9a6',
  darkCard: '#1a1f3a',
};

const DaySelector = ({ selectedDayId, onSelectDay, onFocus }) => {
  const [focusedDayId, setFocusedDayId] = useState(null);
  
  // 7 days per week
  const days = Array.from({ length: 7 }, (_, i) => ({ id: i + 1, name: `Day ${i + 1}` }));

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={days}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const isSelected = selectedDayId === item.id;
          const isFocused = focusedDayId === item.id;
          
          return (
            <Pressable
              style={[
                styles.dayButton, 
                isSelected && styles.dayButtonSelected,
                isFocused && styles.dayButtonFocused
              ]}
              onPress={() => {
                onSelectDay(item.id);
                if (onFocus) onFocus();
              }}
              onFocus={() => {
                setFocusedDayId(item.id);
                if (onFocus) onFocus();
              }}
              onBlur={() => setFocusedDayId(null)}
              android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
            >
              <Text style={[
                styles.dayText, 
                isSelected && styles.dayTextSelected,
                isFocused && !isSelected && styles.dayTextFocused
              ]}>
                {item.name}
              </Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  dayButton: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    backgroundColor: '#1a1f3a',
    borderRadius: 30,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayButtonSelected: {
    backgroundColor: '#FFFFFF',
  },
  dayButtonFocused: {
    borderColor: 'colours.background',
    borderWidth: 4,
    transform: [{ scale: 1.05 }],
  },
  dayText: {
    color: '#a9a9a6',
    fontSize: 16,
    fontWeight: '600',
  },
  dayTextSelected: {
    color: '#0a0e28',
  },
  dayTextFocused: {
    color: 'colours.background',
  },
});

export default DaySelector;
