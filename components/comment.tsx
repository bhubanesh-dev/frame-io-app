import useCommentStore from "@/store/comment.store";
import Ionicons from "@expo/vector-icons/Ionicons";

import { useDrawingStore } from "@/store/drawBoard.store";
import { formatDays } from "@/utils/utils";
import { useState } from "react";
import { Image, Keyboard, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";

import ColorPicker from "./colorPicker";


export default function CommentFooter() {

    const [message, setMessage] = useState<string>("");
    const [isCOlorPickerOpen, setIsColorPickerOpen] = useState(false);

    const { setTimeStamp } = useCommentStore();
    const timeStamp = useCommentStore((state) => state.timeStamp);
    const { setCanvasDisplayed, paths, reset } = useDrawingStore();
    const { addComment } = useCommentStore();

    const handleAddComment = () => {
        if (message.trim().length === 0) return;
        const newComment = {
            commentID: Math.random().toString(36).substring(7),
            comment: message,
            commenter: {
                name: "John Doe",
                profile: "https://i.pravatar.cc/100",
            },
            commentTime: formatDays(new Date()),
            timeStamp: timeStamp,
            drawingPath: paths.length > 0 ? paths : undefined,
        };
        setMessage("");
        setTimeStamp("0:00:00:00");
        Keyboard.dismiss();
        addComment(newComment);
        reset();
    };

    const handleColorPickerShow = () => {
        setIsColorPickerOpen(!isCOlorPickerOpen);
        setCanvasDisplayed(true);
    }

    const handleColorPickerSubmit = () => {
        setIsColorPickerOpen(false);
        if (paths.length === 0) {
            setCanvasDisplayed(false);
        }
        else {
            setCanvasDisplayed(true);
        }
    }

    const handleColorReset = () => {
        setIsColorPickerOpen(false);
        setCanvasDisplayed(false);
    }
    
    return (
        <View>
            <View className="bg-white p-4 border-t border-gray-200">
                <View className="flex-row items-center mb-3">
                    <Image
                        source={{ uri: "https://i.pravatar.cc/100" }}
                        className="w-10 h-10 rounded-full mr-3"
                    />
                    <TextInput
                        placeholder="Write your comment here"
                        placeholderTextColor="#888"
                        className="flex-1 text-base text-gray-800"
                        value={message}
                        onChangeText={setMessage}
                    />
                </View>

                <View className="flex-row items-center justify-between">
                    <TouchableOpacity className="flex-row items-center px-3 py-2 border border-gray-300 rounded-lg">
                        <Ionicons name="time-outline" size={16} />
                        <Text className="ml-2 text-sm text-gray-700">{timeStamp}</Text>
                    </TouchableOpacity>

                    {isCOlorPickerOpen ?
                        <Pressable className="mx-4 p-2 border border-gray-300 rounded-lg" onPress={() => handleColorPickerSubmit()}>
                            <Ionicons name="checkmark-sharp" size={16} />
                        </Pressable>
                        :
                        <Pressable className="mx-4 p-2 border border-gray-300 rounded-lg" onPress={() => handleColorPickerShow()}>
                            <Ionicons name="pencil" size={16} />
                        </Pressable>
                    }

                    <TouchableOpacity className="bg-green-600 px-5 py-2 rounded-lg" onPress={() => handleAddComment()}>
                        <Text className="text-white font-medium" > Comment</Text>
                    </TouchableOpacity>
                </View>
            </View >
            
            {isCOlorPickerOpen && (
                <View
                    className="bg-white/80 border-2 border-gray-700/40 h-16 w-full p-2 rounded-2xl absolute top-2 items-center justify-center"
                >
                    <ColorPicker onReset={() => handleColorReset()} />
                </View>)}
        </View>
    );
}
