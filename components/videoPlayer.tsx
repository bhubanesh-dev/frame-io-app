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
        <View className="py-4 items-center rounded-xl">
            {loading && (
                <ActivityIndicator
                    size="large"
                    color="#000"
                    style={{ position: "absolute", zIndex: 10 }}
                />
            )}
            <VideoView
                style={{ width: 350, aspectRatio: 16 / 9, borderRadius: 12, overflow: "hidden" }}
                player={player}
                allowsPictureInPicture
                onFirstFrameRender={() => setLoading(false)}
                nativeControls
            />
        </View>
    );
};

export default VideoPlayer;
