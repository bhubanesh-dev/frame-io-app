import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function CommentFooter() {
    return (
        <>
            <View className="bg-white p-4 border-t border-gray-200">
                {/* Top row: avatar + input */}
                <View className="flex-row items-center mb-3">
                    <Image
                        source={{ uri: "https://i.pravatar.cc/100" }}
                        className="w-10 h-10 rounded-full mr-3"
                    />
                    <TextInput
                        placeholder="Write your comment here"
                        placeholderTextColor="#888"
                        className="flex-1 text-base text-gray-800"
                    />
                </View>

                {/* Bottom row: timestamp, edit, comment button */}
                <View className="flex-row items-center justify-between">
                    {/* Timestamp dropdown button */}
                    <TouchableOpacity className="flex-row items-center px-3 py-2 border border-gray-300 rounded-lg">
                        {/* <Clock size={18} color="#6b7280" /> */}
                        <Text className="ml-2 text-sm text-gray-700">00:04 ▼</Text>
                    </TouchableOpacity>

                    {/* Edit button */}
                    <TouchableOpacity className="mx-4 p-2 border border-gray-300 rounded-lg">
                        {/* <Pencil size={18} color="#6b7280" /> */}
                    </TouchableOpacity>

                    {/* Comment button */}
                    <TouchableOpacity className="bg-yellow-800 px-5 py-2 rounded-lg">
                        <Text className="text-white font-medium">Comment</Text>
                    </TouchableOpacity>
                </View>
            </View >
        </>
    );
}
