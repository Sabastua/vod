import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Video } from '../types';
import { theme } from '../constants/theme';
import VideoCard from './VideoCard';

interface CategoryRowProps {
  title: string;
  videos: Video[];
  onVideoPress?: (video: Video) => void;
}

export default function CategoryRow({ title, videos, onVideoPress }: CategoryRowProps) {
  const renderVideo = ({ item }: { item: Video }) => (
    <VideoCard
      video={item}
      onPress={() => onVideoPress?.(item)}
      horizontal
    />
  );

  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        data={videos}
        renderItem={renderVideo}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  listContent: {
    paddingHorizontal: theme.spacing.md,
  },
  separator: {
    width: theme.spacing.md,
  },
});

