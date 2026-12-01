import { router } from 'expo-router'
import { addDays, formatLocalDate } from '@/domain/availability'
import { StyleSheet, View } from 'react-native'
import ThemedCard from '../Themed/ThemedCard'
import ThemedText from '../Themed/ThemedText'
import Spacer from '../Spacer'
import ThemedButton from '../Themed/ThemedButton'

let requestSequence = 0

function openCourts(daysFromToday: 0 | 1) {
  const now = new Date()
  router.navigate({
    pathname: '/(tabs)/courts',
    params: {
      bookingDate: formatLocalDate(addDays(now, daysFromToday)),
      bookingRequest: `${now.getTime()}-${++requestSequence}`,
    },
  })
}

const QuickBooking = () => {
  return (
    <ThemedCard>
        <ThemedText style={styles.title}>Quick Booking</ThemedText>
        <Spacer height={5}></Spacer>
        <ThemedText style={styles.title}>When do you want to play</ThemedText>
        <View style={styles.buttonContainer}>
          <ThemedButton 
            title="Today"
            accessibilityRole="button"
            onPress={() => openCourts(0)}
            textStyle={styles.title} />
          <ThemedButton 
            title="Tomorrow"
            accessibilityRole="button"
            onPress={() => openCourts(1)}
            textStyle={styles.title} />
          </View>
    </ThemedCard>
  )
}

export default QuickBooking

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    gap:12
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
  },
});