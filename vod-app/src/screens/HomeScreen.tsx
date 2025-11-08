import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../types/navigation';
import CategoryRow from '../components/CategoryRow';
import { theme } from '../constants/theme';
import { Video } from '../types';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

// Mock data for different categories
const TRENDING_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Epic Movie Trailer',
    thumbnail: 'https://picsum.photos/400/300?random=1',
    duration: '2:34',
    category: 'Action',
    channelName: 'Action Cinema',
  },
  {
    id: '2',
    title: 'Documentary Series',
    thumbnail: 'https://picsum.photos/400/300?random=2',
    duration: '45:20',
    category: 'Documentary',
    channelName: 'Nature Docs',
  },
  {
    id: '3',
    title: 'Sci-Fi Adventure',
    thumbnail: 'https://picsum.photos/400/300?random=3',
    duration: '1:52:30',
    category: 'Sci-Fi',
    channelName: 'Future Films',
  },
  {
    id: '4',
    title: 'Thriller Mystery',
    thumbnail: 'https://picsum.photos/400/300?random=4',
    duration: '1:45:00',
    category: 'Thriller',
    channelName: 'Suspense Studios',
  },
  {
    id: '5',
    title: 'Comedy Special',
    thumbnail: 'https://picsum.photos/400/300?random=5',
    duration: '1:20:15',
    category: 'Comedy',
    channelName: 'Laugh Factory',
  },
];

const RECOMMENDED_VIDEOS: Video[] = [
  {
    id: '6',
    title: 'Drama Series Episode 1',
    thumbnail: 'https://picsum.photos/400/300?random=6',
    duration: '45:00',
    category: 'Drama',
    channelName: 'Drama Central',
  },
  {
    id: '7',
    title: 'Action Packed Adventure',
    thumbnail: 'https://picsum.photos/400/300?random=7',
    duration: '2:15:30',
    category: 'Action',
    channelName: 'Adventure TV',
  },
  {
    id: '8',
    title: 'Horror Night',
    thumbnail: 'https://picsum.photos/400/300?random=8',
    duration: '1:35:20',
    category: 'Horror',
    channelName: 'Midnight Movies',
  },
  {
    id: '9',
    title: 'Romantic Comedy',
    thumbnail: 'https://picsum.photos/400/300?random=9',
    duration: '1:50:45',
    category: 'Romance',
    channelName: 'Love Stories',
  },
  {
    id: '10',
    title: 'Fantasy Quest',
    thumbnail: 'https://picsum.photos/400/300?random=10',
    duration: '2:30:00',
    category: 'Fantasy',
    channelName: 'Mystical Films',
  },
];

const WATCHED_VIDEOS: Video[] = [
  {
    id: '11',
    title: 'Continue Watching: Episode 3',
    thumbnail: 'https://picsum.photos/400/300?random=11',
    duration: '42:15',
    category: 'Drama',
    channelName: 'Series Network',
  },
  {
    id: '12',
    title: 'Your Last Watch',
    thumbnail: 'https://picsum.photos/400/300?random=12',
    duration: '1:25:30',
    category: 'Action',
    channelName: 'Blockbuster Channel',
  },
  {
    id: '13',
    title: 'Recently Viewed',
    thumbnail: 'https://picsum.photos/400/300?random=13',
    duration: '55:20',
    category: 'Documentary',
    channelName: 'Discovery Plus',
  },
  {
    id: '14',
    title: 'Watch Again',
    thumbnail: 'https://picsum.photos/400/300?random=14',
    duration: '1:40:00',
    category: 'Comedy',
    channelName: 'Comedy Central',
  },
];

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  const handleVideoPress = (video: Video) => {
    navigation.navigate('VideoPlayer', { video });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <CategoryRow
          title="Trending Now"
          videos={TRENDING_VIDEOS}
          onVideoPress={handleVideoPress}
        />
        <CategoryRow
          title="Recommended for You"
          videos={RECOMMENDED_VIDEOS}
          onVideoPress={handleVideoPress}
        />
        <CategoryRow
          title="Continue Watching"
          videos={WATCHED_VIDEOS}
          onVideoPress={handleVideoPress}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
});
