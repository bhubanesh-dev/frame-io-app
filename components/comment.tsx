import useCommentStore from "@/store/comment.store";
import Ionicons from "@expo/vector-icons/Ionicons";

import { useState } from "react";
import { Image, Keyboard, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CommentFooter() {

    const [message, setMessage] = useState<string>("");
    const { addComment } = useCommentStore();
    const timeStamp = useCommentStore((state) => state.timeStamp);

    const handleAddComment = () => {
        if (message.trim().length === 0) return;
        const newComment = {
            commentID: Math.random().toString(36).substring(7),
            comment: message,
            commenter: {
                name: "John Doe",
                profile: "https://i.pravatar.cc/100",
            },
            commentTime: new Date().toLocaleTimeString(),
            timeStamp: timeStamp,
        };
        setMessage("");
        Keyboard.dismiss();
        addComment(newComment);
    };
    return (
        <>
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


                    <TouchableOpacity className="mx-4 p-2 border border-gray-300 rounded-lg">
                        <Ionicons name="pencil" size={16} />
                    </TouchableOpacity>

                    <TouchableOpacity className="bg-green-600 px-5 py-2 rounded-lg" onPress={() => handleAddComment()}>
                        <Text className="text-white font-medium" > Comment</Text>
                    </TouchableOpacity>
                </View>
            </View >
        </>
    );
}
