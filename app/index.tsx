
import VideoPlayer from "@/components/videoPlayer";
import { ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


// Add a module declaration for mp4 files in a .d.ts file (see below) if you haven't already.

export default function Index() {


  return (
    <SafeAreaView className="flex-1 bg-slate-300 px-4">
      <ScrollView className="flex-1">
        <Text className="text-center mt-4 text-xl font-medium">
          Nothing 14 Launch
        </Text>
        <VideoPlayer source={require("../assets/video/5.mp4")} />

        
      </ScrollView>
    </SafeAreaView>

  );
}
