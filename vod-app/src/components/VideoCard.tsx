import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Video } from '../types';
import { theme } from '../constants/theme';

const { width } = Dimensions.get('window');
const HORIZONTAL_CARD_WIDTH = width * 0.4; // For horizontal lists
const GRID_CARD_WIDTH = (width - 48) / 2; // For grid layout

interface VideoCardProps {
  video: Video;
  onPress: () => void;
  horizontal?: boolean;
}

export default function VideoCard({ video, onPress, horizontal = false }: VideoCardProps) {
  const cardWidth = horizontal ? HORIZONTAL_CARD_WIDTH : GRID_CARD_WIDTH;
  const cardStyles = {
    container: { width: cardWidth },
    thumbnail: { height: cardWidth * 0.75 },
  };

  return (
    <TouchableOpacity style={[styles.container, cardStyles.container]} onPress={onPress}>
      <Image source={{ uri: video.thumbnail }} style={[styles.thumbnail, cardStyles.thumbnail]} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{video.title}</Text>
        {video.channelName && (
          <Text style={styles.channelName} numberOfLines={1}>{video.channelName}</Text>
        )}
        <Text style={styles.duration}>{video.duration}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  thumbnail: {
    width: '100%',
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
  },
  info: {
    marginTop: theme.spacing.sm,
  },
  title: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  channelName: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginBottom: 2,
  },
  duration: {
    color: theme.colors.textSecondary,
    fontSize: 12,
  },
});
