import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";


import Ionicons from '@expo/vector-icons/Ionicons';


import { Comment } from "@/types/types";

type Props = {
  comment: Comment;
};
const CommentCard: React.FC<Props> = ({ comment }) => {
    return (
        <View
            className={`flex-row gap-3 py-4 px-4 rounded-lg ${comment.isHighlighted ? "bg-green-50" : "bg-white/50"}`}
        >
            <Image source={{ uri: "https://i.pravatar.cc/100" }} className="w-8 h-8 rounded-full" />
            <View className="flex-1">
                <View className="flex-row items-center gap-2">
                    <Text className="font-semibold text-black">{comment.commenter.name}</Text>
                    <Text className="text-gray-400 text-xs">{comment.commentTime}</Text>
                </View>

                {comment.timeStamp ? (
                    <Text className="text-green-600 font-semibold text-sm mt-1">
                        {comment.timeStamp} <Text className="text-black font-normal">{comment.comment}</Text>
                    </Text>
                ) : (
                    <Text className="text-black mt-1">{comment.comment}</Text>
                )}

                <TouchableOpacity className="mt-2">
                    <Text className="text-green-600 text-sm font-medium">Reply</Text>
                </TouchableOpacity>
            </View>
            <View className=" absolute right-6 top-6" >
                <Ionicons name="ellipsis-horizontal-outline" size={16} />
            </View>
        </View>
    );
};
export default CommentCard;