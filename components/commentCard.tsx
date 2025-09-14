import React from "react";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";


import Ionicons from '@expo/vector-icons/Ionicons';


import useCommentStore from "@/store/comment.store";
import { useDrawingStore } from "@/store/drawBoard.store";
import { Comment, Path } from "@/types/types";

type Props = {
    comment: Comment;
};
const CommentCard: React.FC<Props> = ({ comment }) => {

    const { removeComment } = useCommentStore();
    const { setPaths, setCanvasDisplayed } = useDrawingStore();

    const [isDrawingVisible, setIsDrawingVisible] = React.useState(false);

    const handleCanvasShow = (paths?: Path[] | undefined) => {
        setPaths(paths ?? []);
        setCanvasDisplayed(true);
        setIsDrawingVisible(true);
    };

    const handleCanvasHide = () => {
        setPaths([]);
        setCanvasDisplayed(false);
        setIsDrawingVisible(false);
    };

    const handleCommentDelete = (commentID: string) => {
        removeComment(commentID);

    }

    return (
        <View
            className={`flex-row gap-3 py-4 px-4 rounded-lg bg-white`}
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
                {comment.drawingPath && comment.drawingPath.length > 0 && (
                    isDrawingVisible ? (
                        <Pressable className="mt-2" onPress={handleCanvasHide}>
                            <Ionicons
                                name="unlink-sharp"
                                size={24}
                                color={comment.drawingPath[0].color}
                            />
                        </Pressable>
                    ) : (
                        <Pressable className="mt-2" onPress={() => handleCanvasShow(comment.drawingPath)}>
                            <Ionicons
                                name="link-sharp"
                                size={24}
                                color={comment.drawingPath[0].color}
                            />
                        </Pressable>
                    )
                )}

                <TouchableOpacity className="mt-2">
                    <Text className="text-green-600 text-sm font-medium">Reply</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => handleCommentDelete(comment.commentID)} className=" absolute right-6 top-6" >
                <Ionicons name="trash-outline" size={16} />
            </TouchableOpacity>
        </View>
    );
};
export default CommentCard;