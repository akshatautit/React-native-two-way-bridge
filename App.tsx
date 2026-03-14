import React, { useEffect } from 'react'
import { View, Text, NativeModules, NativeEventEmitter, Button, StyleSheet } from 'react-native'

const { CalendarModule } = NativeModules;

// ✅ setup event emitter
const calendarEventEmitter = new NativeEventEmitter(CalendarModule);

export default function App() {

  useEffect(() => {
    // ✅ 2nd way — JS listens for events from Java
    const simpleListener = calendarEventEmitter.addListener('SimpleEvent', (data) => {
      console.log('📩 Java → JS SimpleEvent:', data.message);
    });

    const callbackListener = calendarEventEmitter.addListener('CallbackEvent', (data) => {
      console.log('📩 Java → JS CallbackEvent:', data.message);
    });

    const promiseListener = calendarEventEmitter.addListener('PromiseEvent', (data) => {
      console.log('📩 Java → JS PromiseEvent:', data.message);
    });

    // ✅ cleanup listeners on unmount
    return () => {
      simpleListener.remove();
      callbackListener.remove();
      promiseListener.remove();
    };
  }, []);

  // ✅ 1st way — JS calls Java
  const handleSimple = () => {
    CalendarModule.createCalendarEvent('Simple Event', 'Simple Location');
    console.log('JS → Java: Simple called!');
  };

  const handleCallback = () => {
    CalendarModule.createCalendarEventCallback(
      'Callback Event',
      'Callback Location',
      (success: string) => console.log('JS → Java Callback Success:', success),
      (error: string) => console.log('JS → Java Callback Error:', error)
    );
  };

  const handlePromise = async () => {
    try {
      const response = await CalendarModule.createCalendarEventPromise(
        'Promise Event',
        'Promise Location'
      );
      console.log('JS → Java Promise Success:', response);
    } catch (e: any) {
      console.log('JS → Java Promise Error:', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>2 Way Bridge 🔁</Text>

      <View style={styles.button}>
        <Button title="Simple Call ⚪" onPress={handleSimple} />
      </View>
      <View style={styles.button}>
        <Button title="Test Callback 🟡" onPress={handleCallback} />
      </View>
      <View style={styles.button}>
        <Button title="Test Promise 🔵" onPress={handlePromise} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  button: {
    marginBottom: 15,
    width: '80%',
  }
});
