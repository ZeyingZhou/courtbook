import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { AppState, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View } from '@/components/Themed/Themed';
import ThemedText from '@/components/Themed/ThemedText';
import Spacer from '@/components/Spacer';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import ThemedCard from '@/components/Themed/ThemedCard';
import QuickBooking from '@/components/home/QuickBooking';
import BookingSummary from '@/components/bookings/BookingSummary';
import { getNextBooking } from '@/domain/bookings';
import { useBookings } from '@/providers/BookingsProvider';

export default function Home() {
  const colors = Colors[useColorScheme()];
  const insets = useSafeAreaInsets();
  const { bookings } = useBookings();
  const [now, setNow] = useState(() => new Date());
  const nextBooking = getNextBooking(bookings, now);

  useFocusEffect(useCallback(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      const current = new Date();
      setNow(current);
      timer = setTimeout(refresh, 60_000 - current.getTime() % 60_000);
    };
    refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        clearTimeout(timer);
        refresh();
      }
    });
    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, []));

  return (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContent,{ paddingTop: insets.top + 20 },]}
      style={[styles.scrollContainer,{backgroundColor: colors.background}]}>
      <View>
        <ThemedText style={styles.heading}>CourtBook 🎾</ThemedText>
        <Spacer height={10}></Spacer>
        <ThemedText style={styles.heading}>Ready for your next match? </ThemedText>
      </View>
      <QuickBooking/>
      <ThemedText style={styles.title}>Upcoming Booking</ThemedText>
      <ThemedCard>
        {nextBooking
          ? <BookingSummary slot={nextBooking.slot} />
          : <ThemedText>No upcoming bookings yet.</ThemedText>}
      </ThemedCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  scrollContainer: {
    flex:1
  },
  scrollContent: {
    padding: 20,
    gap: 24
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    flexDirection: "row",
    gap:12
  },
  heading: {
    fontSize:20,
    fontWeight: "bold"
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
  },
});
