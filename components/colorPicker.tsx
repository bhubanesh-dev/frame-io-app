import { useDrawingStore } from "@/store/drawBoard.store";
import Ionicons from "@expo/vector-icons/Ionicons";
import { TouchableOpacity, View } from "react-native";

const colors = ["red", "blue", "green", "black","yellow", "purple", "orange"];

type ColorPickerProps = {
  onReset?: () => void;
};

const ColorPicker = ({ onReset }: ColorPickerProps) => {
  const { setColor, selectedColor } = useDrawingStore();
  const { reset } = useDrawingStore();
  const handleReset = () => {
    reset();
    if(onReset) onReset();
  }

  return (
    <View className="flex-row gap-2 m-2 items-center">
      {colors.map((c) => (
        <TouchableOpacity
          key={c}
          onPress={() => setColor(c)}
          className={`w-8 h-8 rounded-full border-2 ${
            selectedColor === c ? "border-black" : "border-transparent"
          }`}
          style={{ backgroundColor: c }}
        />
      ))}

      <TouchableOpacity
        onPress={handleReset}
        className="w-8 h-8 items-center justify-center border-2 border-gray-300 rounded-full"
      >
        <Ionicons name="trash-outline" size={16} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default ColorPicker;
