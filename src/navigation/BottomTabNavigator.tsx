import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

// Minimal placeholder screens - intentionally empty
function FeedScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.center}>
        <Text style={styles.title}>Feed Coming Soon</Text>
      </View>
    </SafeAreaView>
  );
}

// Innovation tab - navigates to projects list immediately
function InnovationTabScreen({ navigation }: any) {
  React.useEffect(() => {
    // Automatically navigate to projects list when tab is opened
    const unsubscribe = navigation.addListener('focus', () => {
      navigation.navigate('InnovationList');
    });
    
    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.center}>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('InnovationList')}
        >
          <Icon name="bulb" size={48} color="#F97316" />
          <Text style={styles.navButtonText}>View Projects</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function HubsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.center}>
        <Text style={styles.title}>Hubs Coming Soon</Text>
      </View>
    </SafeAreaView>
  );
}

function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.center}>
        <Text style={styles.title}>Explore Coming Soon</Text>
      </View>
    </SafeAreaView>
  );
}

export default function BottomTabNavigator() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string;

            if (route.name === 'Feed') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Innovation') {
              iconName = focused ? 'bulb' : 'bulb-outline';
            } else if (route.name === 'Hubs') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Explore') {
              iconName = focused ? 'compass' : 'compass-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            } else {
              iconName = 'circle';
            }

            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#F97316',
          tabBarInactiveTintColor: '#666',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#e0e0e0',
            paddingBottom: 8,
            paddingTop: 8,
            height: 65,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
          headerShown: false,
        })}
      >
        <Tab.Screen 
          name="Feed" 
          component={FeedScreen}
          options={{
            tabBarLabel: 'Feed',
          }}
        />
        <Tab.Screen
          name="Innovation"
          component={InnovationTabScreen}
          options={{
            tabBarLabel: 'Innovation',
          }}
        />
        <Tab.Screen 
          name="Hubs" 
          component={HubsScreen}
          options={{
            tabBarLabel: 'Hubs',
          }}
        />
        <Tab.Screen 
          name="Explore" 
          component={ExploreScreen}
          options={{
            tabBarLabel: 'Explore',
          }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Profile',
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  navButton: {
    alignItems: 'center',
    padding: 20,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F97316',
    marginTop: 8,
  },
});