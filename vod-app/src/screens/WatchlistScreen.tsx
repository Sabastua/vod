import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';
import { Video } from '../types';
import VideoCard from '../components/VideoCard';

// Mock watchlist data
const WATCHLIST_VIDEOS: Video[] = [
  {
    id: 'w1',
    title: 'Saved Movie 1',
    thumbnail: 'https://picsum.photos/400/300?random=20',
    duration: '1:45:00',
    category: 'Action',
    channelName: 'Action Cinema',
  },
  {
    id: 'w2',
    title: 'Saved Series Episode 1',
    thumbnail: 'https://picsum.photos/400/300?random=21',
    duration: '45:30',
    category: 'Drama',
    channelName: 'Drama Central',
  },
  {
    id: 'w3',
    title: 'Watch Later Documentary',
    thumbnail: 'https://picsum.photos/400/300?random=22',
    duration: '1:20:15',
    category: 'Documentary',
    channelName: 'Nature Docs',
  },
];

export default function WatchlistScreen() {
  const handleVideoPress = (video: Video) => {
    console.log('Watchlist video pressed:', video.id, video.title);
    // Navigate to video player
  };

  const renderVideo = ({ item }: { item: Video }) => (
    <View style={styles.videoWrapper}>
      <VideoCard
        video={item}
        onPress={() => handleVideoPress(item)}
        horizontal={false}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Watchlist</Text>
        <Text style={styles.subtitle}>
          {WATCHLIST_VIDEOS.length} {WATCHLIST_VIDEOS.length === 1 ? 'video' : 'videos'} saved
        </Text>
      </View>
      {WATCHLIST_VIDEOS.length > 0 ? (
        <FlatList
          data={WATCHLIST_VIDEOS}
          renderItem={renderVideo}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your watchlist is empty</Text>
          <Text style={styles.emptySubtext}>
            Start saving videos to watch later
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surface,
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  listContent: {
    padding: theme.spacing.md,
  },
  row: {
    justifyContent: 'space-between',
  },
  videoWrapper: {
    flex: 1,
    maxWidth: '48%',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  emptySubtext: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
});

