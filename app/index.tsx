import CommentFooter from "@/components/comment";
import CommentCard from "@/components/commentCard";
import VideoPlayer from "@/components/videoPlayer";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { KeyboardAvoidingView, KeyboardToolbar } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";
import { comments } from "../constants/constant";


export default function Index() {

  return (
    <SafeAreaView className="flex-1  bg-slate-200">

      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <Text className="text-center mt-3  text-xl font-medium">
          Nothing 14 Launch
        </Text>
        <VideoPlayer source={require("../assets/video/5.mp4")} />
        <Text className="text-xl px-4 mb-1 font-semibold">Comments <Text >{comments.length}</Text></Text>
        <FlatList
          style={{ flex: 1, marginTop: 4 }}
          data={comments}
          renderItem={({ item }) => (
            <CommentCard
              comment={item}
            />
          )}
          keyExtractor={(item) => item.commentID}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View className="h-1" />}
        />
        <View className="bg-white rounded-t-xl p-2">
          <CommentFooter />
        </View>

      </KeyboardAvoidingView>
      <KeyboardToolbar />
    </SafeAreaView>
  );
}
