import CommentFooter from "@/components/comment";
import CommentCard from "@/components/commentCard";
import VideoPlayer from "@/components/videoPlayer";
import useCommentStore from "@/store/comment.store";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { KeyboardAvoidingView, KeyboardToolbar } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {

  const { comments } = useCommentStore();

  return (
    <SafeAreaView className="flex-1  bg-slate-100/80">

      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <Text className="text-center mt-3  text-xl font-medium">
          Nothing 14 Launch
        </Text>
        <VideoPlayer source={require("../assets/video/5.mp4")} />
        <Text className="text-lg px-4 mb-1 mt-3 font-semibold">Comments <Text >{comments.length}</Text></Text>
        <View className="flex-1">
          <FlatList
            data={comments}
            renderItem={({ item }) => <CommentCard comment={item} />}
            keyExtractor={(item) => item.commentID}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View className="h-1" />}
            contentContainerStyle={{ paddingBottom: 80 }}
            ListEmptyComponent={() => (
              <View className="flex-1 items-center justify-center">
                <Text className="text-gray-500">No comments yet</Text>
              </View>
            )}
          />
        </View>
        <View className="bg-white rounded-t-xl p-2">
          <CommentFooter />
        </View>

      </KeyboardAvoidingView>
      <KeyboardToolbar />
    </SafeAreaView>
  );
}
