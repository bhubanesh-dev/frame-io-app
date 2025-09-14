import useCommentStore from "@/store/comment.store";
import { useDrawingStore } from "@/store/drawBoard.store";
import { formatTime } from "@/utils/utils";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import DrawingCanvas from "./drwaingCanvas";

type VideoPlayerProps = {
    source: any; // allow both require() and uri
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ source }) => {
    const [loading, setLoading] = useState(true);
    const { setTimeStamp } = useCommentStore();

    const player = useVideoPlayer(source, (p) => {
        p.loop = true;
        p.play();
    });

    useEffect(() => {
        if (!player) return;
        const onPlayingChange = (payload: { isPlaying: boolean }) => {
            if (!payload.isPlaying) {
                const formatted = formatTime(player.currentTime);
                setTimeStamp(formatted);
            }
        };

        player.addListener("playingChange", onPlayingChange);
        return () => {
            player.removeListener("playingChange", onPlayingChange);
        };
    }, [player]);


    const isCanvasDisplayed  = useDrawingStore((state) => state.isCanvasDisplayed);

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
            {isCanvasDisplayed && <DrawingCanvas />}
        </View>
    );
};

export default VideoPlayer;
