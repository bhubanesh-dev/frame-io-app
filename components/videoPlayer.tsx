import { useVideoPlayer, VideoView } from "expo-video";
import React, { useState } from "react";
import { ActivityIndicator, View } from "react-native";

type VideoPlayerProps = {
  source: string;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ source }) => {
  const [loading, setLoading] = useState(true);

  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
    p.play();
  });

  return (
    <View className="flex-1 items-center justify-center px-12 rounded-3xl overflow-hidden shadow-inner mt-8">
      {loading && (
        <ActivityIndicator
          size="large"
          color="#000"
          style={{ position: "absolute", zIndex: 10 }}
        />
      )}
      <VideoView
        style={{ width: 350, height: 200 }}
        className="rounded-3xl"
        player={player}
        allowsPictureInPicture
        onFirstFrameRender={() => setLoading(false)}
      />
    </View>
  );
};

export default VideoPlayer;
