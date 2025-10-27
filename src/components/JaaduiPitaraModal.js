// import React from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   Pressable,
//   FlatList,
//   Image,
//   StyleSheet,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// const JaaduiPitaraModal = ({ 
//   visible, 
//   onClose, 
//   items, 
//   focusedButton, 
//   setFocusedButton 
// }) => {
//   const renderPitaraItem = ({ item, index }) => {
//     const isFocused = focusedButton === `pitara_${index}`;
    
//     return (
//       <Pressable
//         style={[
//           styles.pitaraItem,
//           isFocused && styles.pitaraItemFocused
//         ]}
//         onFocus={() => setFocusedButton(`pitara_${index}`)}
//         onBlur={() => setFocusedButton(null)}
//         onPress={() => {
//           console.log('Pitara item pressed:', item);
//           // TODO: Add functionality (e.g., show details, unlock content)
//         }}
//       >
//         <View style={styles.pitaraNumber}>
//           <Text style={styles.pitaraNumberText}>{index + 1}</Text>
//         </View>
        
//         <Image 
//           source={item.image}
//           style={styles.pitaraImage}
//           resizeMode="cover"
//         />
        
//         <View style={styles.pitaraInfo}>
//           <Text style={styles.pitaraName}>{item.name}</Text>
//           <Text style={styles.pitaraDescription}>{item.description}</Text>
//         </View>
        
//         <View style={styles.pitaraCode}>
//           <Text style={styles.pitaraCodeText}>{item.code}</Text>
//         </View>
//       </Pressable>
//     );
//   };

//   return (
//     <Modal
//       visible={visible}
//       transparent={true}
//       animationType="fade"
//       onRequestClose={onClose}
//     >
//       <Pressable 
//         style={styles.modalBackdrop}
//         onPress={onClose}
//       >
//         <Pressable 
//           style={styles.pitaraModal}
//           onPress={(e) => e.stopPropagation()}
//         >
//           <View style={styles.pitaraHeader}>
//             <Text style={styles.pitaraTitle}>Inside Jaadui Pitara</Text>
//             <Pressable 
//               style={styles.pitaraCloseButton}
//               onPress={onClose}
//               onFocus={() => setFocusedButton('close_pitara')}
//               onBlur={() => setFocusedButton(null)}
//             >
//               <Icon name="close" size={32} color="white" />
//             </Pressable>
//           </View>

//           {items.length > 0 ? (
//             <FlatList
//               data={items}
//               renderItem={renderPitaraItem}
//               keyExtractor={(item) => item.id}
//               contentContainerStyle={styles.pitaraList}
//               ItemSeparatorComponent={() => <View style={styles.pitaraSeparator} />}
//             />
//           ) : (
//             <View style={styles.pitaraEmpty}>
//               <Icon name="inbox" size={64} color="rgba(255,255,255,0.3)" />
//               <Text style={styles.pitaraEmptyText}>
//                 No items in Jaadui Pitara for this lesson
//               </Text>
//             </View>
//           )}
//         </Pressable>
//       </Pressable>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalBackdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.85)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   pitaraModal: {
//     width: '75%',
//     maxHeight: '85%',
//     backgroundColor: '#1a1a1a',
//     borderRadius: 16,
//     overflow: 'hidden',
//   },
//   pitaraHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 24,
//     borderBottomWidth: 1,
//     borderBottomColor: 'rgba(255, 255, 255, 0.1)',
//   },
//   pitaraTitle: {
//     color: 'white',
//     fontSize: 28,
//     fontWeight: 'bold',
//   },
//   pitaraCloseButton: {
//     padding: 8,
//   },
//   pitaraList: {
//     padding: 24,
//   },
//   pitaraItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 16,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255, 255, 255, 0.05)',
//   },
//   pitaraItemFocused: {
//     backgroundColor: 'rgba(255, 255, 255, 0.15)',
//     transform: [{ scale: 1.02 }],
//   },
//   pitaraNumber: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: 'rgba(255, 255, 255, 0.1)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 16,
//   },
//   pitaraNumberText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   pitaraImage: {
//     width: 120,
//     height: 80,
//     borderRadius: 8,
//     marginRight: 20,
//   },
//   pitaraInfo: {
//     flex: 1,
//     marginRight: 20,
//   },
//   pitaraName: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   pitaraDescription: {
//     color: 'rgba(255, 255, 255, 0.7)',
//     fontSize: 14,
//   },
//   pitaraCode: {
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     backgroundColor: 'rgba(255, 255, 255, 0.1)',
//     borderRadius: 6,
//   },
//   pitaraCodeText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   pitaraSeparator: {
//     height: 12,
//   },
//   pitaraEmpty: {
//     padding: 60,
//     alignItems: 'center',
//   },
//   pitaraEmptyText: {
//     color: 'rgba(255, 255, 255, 0.5)',
//     fontSize: 16,
//     marginTop: 16,
//     textAlign: 'center',
//   },
// });

// export default JaaduiPitaraModal;

import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  FlatList,
  Image,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const JaaduiPitaraModal = ({ 
  visible, 
  onClose, 
  items, 
  focusedButton, 
  setFocusedButton 
}) => {
  const closeButtonRef = useRef(null);

  // Auto-focus close button when modal opens
  useEffect(() => {
    if (visible && closeButtonRef.current) {
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);
    }
  }, [visible]);

  const renderPitaraItem = ({ item, index }) => {
    const isFocused = focusedButton === `pitara_${index}`;
    
    return (
      <Pressable
        style={[
          styles.pitaraItem,
          isFocused && styles.pitaraItemFocused
        ]}
        onFocus={() => setFocusedButton(`pitara_${index}`)}
        onBlur={() => setFocusedButton(null)}
        onPress={() => {
          console.log('Pitara item pressed:', item);
        }}
      >
        <View style={styles.pitaraNumber}>
          <Text style={styles.pitaraNumberText}>{index + 1}</Text>
        </View>
        
        <Image 
          source={item.image}
          style={styles.pitaraImage}
          resizeMode="cover"
        />
        
        <View style={styles.pitaraInfo}>
          <Text style={styles.pitaraName}>{item.name}</Text>
          <Text style={styles.pitaraDescription}>{item.description}</Text>
        </View>
        
        <View style={styles.pitaraCode}>
          <Text style={styles.pitaraCodeText}>{item.code}</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable 
        style={styles.modalBackdrop}
        onPress={onClose}
      >
        <Pressable 
          style={styles.pitaraModal}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.pitaraHeader}>
            <Text style={styles.pitaraTitle}>Inside Jaadui Pitara</Text>
            
            {/* UPDATED: Close button with ref and hasTVPreferredFocus */}
            <Pressable 
              ref={closeButtonRef}
              style={[
                styles.pitaraCloseButton,
                focusedButton === 'close_pitara' && styles.closeButtonFocused
              ]}
              onPress={onClose}
              onFocus={() => setFocusedButton('close_pitara')}
              onBlur={() => setFocusedButton(null)}
              hasTVPreferredFocus={true}  // ← Auto-focus on TV
            >
              <Icon name="close" size={32} color="white" />
            </Pressable>
          </View>

          {items.length > 0 ? (
            <FlatList
              data={items}
              renderItem={renderPitaraItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.pitaraList}
              ItemSeparatorComponent={() => <View style={styles.pitaraSeparator} />}
            />
          ) : (
            <View style={styles.pitaraEmpty}>
              <Icon name="inbox" size={64} color="rgba(255,255,255,0.3)" />
              <Text style={styles.pitaraEmptyText}>
                No items in Jaadui Pitara for this lesson
              </Text>
            </View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pitaraModal: {
    width: '75%',
    maxHeight: '85%',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    overflow: 'hidden',
  },
  pitaraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  pitaraTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  pitaraCloseButton: {
    padding: 12,
    borderRadius: 8,
  },
  // NEW: Focus style for close button
  closeButtonFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    transform: [{ scale: 1.1 }],
  },
  pitaraList: {
    padding: 24,
  },
  pitaraItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  pitaraItemFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    transform: [{ scale: 1.02 }],
  },
  pitaraNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  pitaraNumberText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  pitaraImage: {
    width: 120,
    height: 80,
    borderRadius: 8,
    marginRight: 20,
  },
  pitaraInfo: {
    flex: 1,
    marginRight: 20,
  },
  pitaraName: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  pitaraDescription: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  pitaraCode: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 6,
  },
  pitaraCodeText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  pitaraSeparator: {
    height: 12,
  },
  pitaraEmpty: {
    padding: 60,
    alignItems: 'center',
  },
  pitaraEmptyText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
  },
});

export default JaaduiPitaraModal;
